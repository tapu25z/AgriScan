import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  NotFoundException,
  Inject,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { UsersService } from '../users/users.service';
import { OtpMailService } from './otp-mail.service';
import { AuthTokenService } from './auth-token.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import type { JwtPayload } from '../../common/types/authenticated-request';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private otpMailService: OtpMailService,
    private tokenService: AuthTokenService,
  ) {}

  // ════════════════════════════════════════════════════════════
  // 1. ĐĂNG KÝ BẰNG EMAIL + MẬT KHẨU
  // ════════════════════════════════════════════════════════════
  async register(data: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(data.email);

    if (existingUser) {
      throw new BadRequestException('Email này đã được sử dụng!');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    await this.usersService.create({
      fullName: data.fullName,
      email: data.email,
      password: hashedPassword,
      isPasswordSet: true,
      authProviders: ['local'],
    });

    return {
      message: 'Tạo tài khoản thành công! Vui lòng đăng nhập.',
      email: data.email,
    };
  }

  // ════════════════════════════════════════════════════════════
  // 2. ĐĂNG NHẬP BẰNG EMAIL + MẬT KHẨU
  // ════════════════════════════════════════════════════════════
  async login(data: LoginDto) {
    const user = await this.usersService.findByEmail(data.email);
    if (!user) throw new UnauthorizedException('Sai email hoặc mật khẩu!');

    if (!user.isPasswordSet || !user.password) {
      throw new UnauthorizedException('Sai email hoặc mật khẩu!');
    }

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Sai email hoặc mật khẩu!');

    return this.tokenService.generateTokens(
      user._id.toString(),
      user.email,
      user.fullName,
      user.plan,
      user.isPasswordSet,
      user.role,
    );
  }

  // ════════════════════════════════════════════════════════════
  // 5. THIẾT LẬP MẬT KHẨU CHO TÀI KHOẢN CŨ CHƯA CÓ MẬT KHẨU
  // ════════════════════════════════════════════════════════════
  async setPassword(userId: string, newPassword: string) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new UnauthorizedException('Người dùng không tồn tại!');

    if (user.isPasswordSet) {
      throw new BadRequestException(
        'Mật khẩu đã được thiết lập trước đó. Vui lòng sử dụng chức năng Đổi mật khẩu.',
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.usersService.setPassword(userId, hashedPassword);

    return {
      message:
        'Thiết lập mật khẩu thành công! Bạn có thể đăng nhập bằng email và mật khẩu từ bây giờ.',
    };
  }

  // ════════════════════════════════════════════════════════════
  // 6. ĐĂNG XUẤT
  // ════════════════════════════════════════════════════════════
  async logout(userId: string) {
    const existingToken = await this.tokenService.getStoredRefreshToken(userId);

    if (!existingToken) {
      throw new BadRequestException('Bạn đã đăng xuất trước đó rồi!');
    }

    await this.tokenService.revokeRefreshToken(userId);
    return { message: 'Đăng xuất thành công!' };
  }

  // ════════════════════════════════════════════════════════════
  // 7. CẤP LẠI TOKEN (Refresh Token)
  // ════════════════════════════════════════════════════════════
  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify<JwtPayload>(refreshToken);
      const userId = payload.sub;

      const cachedToken = await this.tokenService.getStoredRefreshToken(userId);
      if (cachedToken !== refreshToken) {
        throw new UnauthorizedException(
          'Token không hợp lệ hoặc bạn đã đăng xuất!',
        );
      }

      const user = await this.usersService.findByEmail(payload.email);

      return this.tokenService.generateTokens(
        userId,
        payload.email,
        user?.fullName,
        user?.plan,
        user?.isPasswordSet,
        user?.role,
      );
    } catch {
      throw new UnauthorizedException(
        'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại!',
      );
    }
  }

  // ════════════════════════════════════════════════════════════
  // 8. QUÊN MẬT KHẨU - GỬI OTP
  // ════════════════════════════════════════════════════════════
  async forgotPassword(email: string) {
    const isLocked = await this.cacheManager.get(`lockout:${email}`);
    if (isLocked) {
      throw new BadRequestException(
        'Tài khoản đang bị vô hiệu hóa 30 phút do nhập sai OTP quá nhiều lần.',
      );
    }

    const user = await this.usersService.findByEmail(email);
    if (!user)
      throw new NotFoundException('Email không tồn tại trong hệ thống!');

    const otp = this.otpMailService.generateOtp();
    await this.cacheManager.set(`otp:${email}`, otp, 60 * 1000);

    await this.otpMailService.sendOtpEmail(email, user.fullName, otp);

    return { message: 'Mã OTP đã được gửi đến email của bạn!' };
  }

  // ════════════════════════════════════════════════════════════
  // 9. XÁC NHẬN OTP
  // ════════════════════════════════════════════════════════════
  async verifyOtp(email: string, otp: string) {
    const isLocked = await this.cacheManager.get(`lockout:${email}`);
    if (isLocked) {
      throw new BadRequestException(
        'Tài khoản đang bị vô hiệu hóa 30 phút do nhập sai OTP quá nhiều lần.',
      );
    }

    const cachedOtp = await this.cacheManager.get(`otp:${email}`);
    if (!cachedOtp) {
      throw new BadRequestException('Mã OTP đã hết hạn hoặc không tồn tại!');
    }

    if (cachedOtp !== otp) {
      let attempts =
        (await this.cacheManager.get<number>(`otp_attempts:${email}`)) || 0;
      attempts += 1;

      if (attempts >= 5) {
        await this.cacheManager.set(`lockout:${email}`, true, 30 * 60 * 1000);
        await this.cacheManager.del(`otp_attempts:${email}`);
        await this.cacheManager.del(`otp:${email}`);
        throw new BadRequestException(
          'Bạn đã nhập sai 5 lần. Chức năng khôi phục bị khóa 30 phút!',
        );
      }

      await this.cacheManager.set(
        `otp_attempts:${email}`,
        attempts,
        10 * 60 * 1000,
      );
      throw new BadRequestException(
        `Mã OTP không chính xác! Bạn còn ${5 - attempts} lần thử.`,
      );
    }

    await this.cacheManager.del(`otp:${email}`);
    await this.cacheManager.del(`otp_attempts:${email}`);

    const resetToken = crypto.randomBytes(32).toString('hex');
    await this.cacheManager.set(
      `reset_token:${email}`,
      resetToken,
      5 * 60 * 1000,
    );

    return { message: 'Xác thực OTP thành công!', resetToken };
  }

  // ════════════════════════════════════════════════════════════
  // 10. ĐẶT LẠI MẬT KHẨU MỚI
  // ════════════════════════════════════════════════════════════
  async resetPassword(email: string, resetToken: string, newPassword: string) {
    const cachedToken = await this.cacheManager.get(`reset_token:${email}`);

    if (!cachedToken || cachedToken !== resetToken) {
      throw new BadRequestException(
        'Phiên đổi mật khẩu đã hết hạn hoặc không hợp lệ!',
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.usersService.updatePassword(email, hashedPassword);
    await this.cacheManager.del(`reset_token:${email}`);

    return { message: 'Đổi mật khẩu thành công! Bạn có thể đăng nhập.' };
  }

  // ════════════════════════════════════════════════════════════
  // 11. LẤY THÔNG TIN PROFILE
  // ════════════════════════════════════════════════════════════
  async getProfile(userId: string) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new UnauthorizedException('Người dùng không tồn tại!');

    return {
      id: user._id.toString(),
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      plan: user.plan,
      planExpiresAt: user.planExpiresAt,
      dailyImageCount: user.dailyImageCount,
      dailyPromptCount: user.dailyPromptCount,
      // Legacy account metadata; kept for existing user records.
      authProviders: user.authProviders,
      isPasswordSet: user.isPasswordSet,
      isGoogleLinked: !!user.googleId,
      isFacebookLinked: !!user.facebookId,
    };
  }

}
