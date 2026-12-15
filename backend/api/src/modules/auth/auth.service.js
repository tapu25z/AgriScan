"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const cache_manager_1 = require("@nestjs/cache-manager");
const bcrypt = __importStar(require("bcrypt"));
const crypto = __importStar(require("crypto"));
const users_service_1 = require("../users/users.service");
const otp_mail_service_1 = require("./otp-mail.service");
const auth_token_service_1 = require("./auth-token.service");
let AuthService = class AuthService {
    usersService;
    jwtService;
    cacheManager;
    otpMailService;
    tokenService;
    constructor(usersService, jwtService, cacheManager, otpMailService, tokenService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.cacheManager = cacheManager;
        this.otpMailService = otpMailService;
        this.tokenService = tokenService;
    }
    // ════════════════════════════════════════════════════════════
    // 1. ĐĂNG KÝ BẰNG EMAIL + MẬT KHẨU
    // ════════════════════════════════════════════════════════════
    async register(data) {
        const existingUser = await this.usersService.findByEmail(data.email);
        if (existingUser) {
            throw new common_1.BadRequestException('Email này đã được sử dụng!');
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
    async login(data) {
        const user = await this.usersService.findByEmail(data.email);
        if (!user)
            throw new common_1.UnauthorizedException('Sai email hoặc mật khẩu!');
        if (!user.isPasswordSet || !user.password) {
            throw new common_1.UnauthorizedException('Sai email hoặc mật khẩu!');
        }
        const isMatch = await bcrypt.compare(data.password, user.password);
        if (!isMatch)
            throw new common_1.UnauthorizedException('Sai email hoặc mật khẩu!');
        return this.tokenService.generateTokens(user._id.toString(), user.email, user.fullName, user.plan, user.isPasswordSet, user.role);
    }
    // ════════════════════════════════════════════════════════════
    // 5. THIẾT LẬP MẬT KHẨU CHO TÀI KHOẢN CŨ CHƯA CÓ MẬT KHẨU
    // ════════════════════════════════════════════════════════════
    async setPassword(userId, newPassword) {
        const user = await this.usersService.findById(userId);
        if (!user)
            throw new common_1.UnauthorizedException('Người dùng không tồn tại!');
        if (user.isPasswordSet) {
            throw new common_1.BadRequestException('Mật khẩu đã được thiết lập trước đó. Vui lòng sử dụng chức năng Đổi mật khẩu.');
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await this.usersService.setPassword(userId, hashedPassword);
        return {
            message: 'Thiết lập mật khẩu thành công! Bạn có thể đăng nhập bằng email và mật khẩu từ bây giờ.',
        };
    }
    // ════════════════════════════════════════════════════════════
    // 6. ĐĂNG XUẤT
    // ════════════════════════════════════════════════════════════
    async logout(userId) {
        const existingToken = await this.tokenService.getStoredRefreshToken(userId);
        if (!existingToken) {
            throw new common_1.BadRequestException('Bạn đã đăng xuất trước đó rồi!');
        }
        await this.tokenService.revokeRefreshToken(userId);
        return { message: 'Đăng xuất thành công!' };
    }
    // ════════════════════════════════════════════════════════════
    // 7. CẤP LẠI TOKEN (Refresh Token)
    // ════════════════════════════════════════════════════════════
    async refreshToken(refreshToken) {
        try {
            const payload = this.jwtService.verify(refreshToken);
            const userId = payload.sub;
            const cachedToken = await this.tokenService.getStoredRefreshToken(userId);
            if (cachedToken !== refreshToken) {
                throw new common_1.UnauthorizedException('Token không hợp lệ hoặc bạn đã đăng xuất!');
            }
            const user = await this.usersService.findByEmail(payload.email);
            return this.tokenService.generateTokens(userId, payload.email, user?.fullName, user?.plan, user?.isPasswordSet, user?.role);
        }
        catch {
            throw new common_1.UnauthorizedException('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại!');
        }
    }
    // ════════════════════════════════════════════════════════════
    // 8. QUÊN MẬT KHẨU - GỬI OTP
    // ════════════════════════════════════════════════════════════
    async forgotPassword(email) {
        const isLocked = await this.cacheManager.get(`lockout:${email}`);
        if (isLocked) {
            throw new common_1.BadRequestException('Tài khoản đang bị vô hiệu hóa 30 phút do nhập sai OTP quá nhiều lần.');
        }
        const user = await this.usersService.findByEmail(email);
        if (!user)
            throw new common_1.NotFoundException('Email không tồn tại trong hệ thống!');
        const otp = this.otpMailService.generateOtp();
        await this.cacheManager.set(`otp:${email}`, otp, 60 * 1000);
        await this.otpMailService.sendOtpEmail(email, user.fullName, otp);
        return { message: 'Mã OTP đã được gửi đến email của bạn!' };
    }
    // ════════════════════════════════════════════════════════════
    // 9. XÁC NHẬN OTP
    // ════════════════════════════════════════════════════════════
    async verifyOtp(email, otp) {
        const isLocked = await this.cacheManager.get(`lockout:${email}`);
        if (isLocked) {
            throw new common_1.BadRequestException('Tài khoản đang bị vô hiệu hóa 30 phút do nhập sai OTP quá nhiều lần.');
        }
        const cachedOtp = await this.cacheManager.get(`otp:${email}`);
        if (!cachedOtp) {
            throw new common_1.BadRequestException('Mã OTP đã hết hạn hoặc không tồn tại!');
        }
        if (cachedOtp !== otp) {
            let attempts = (await this.cacheManager.get(`otp_attempts:${email}`)) || 0;
            attempts += 1;
            if (attempts >= 5) {
                await this.cacheManager.set(`lockout:${email}`, true, 30 * 60 * 1000);
                await this.cacheManager.del(`otp_attempts:${email}`);
                await this.cacheManager.del(`otp:${email}`);
                throw new common_1.BadRequestException('Bạn đã nhập sai 5 lần. Chức năng khôi phục bị khóa 30 phút!');
            }
            await this.cacheManager.set(`otp_attempts:${email}`, attempts, 10 * 60 * 1000);
            throw new common_1.BadRequestException(`Mã OTP không chính xác! Bạn còn ${5 - attempts} lần thử.`);
        }
        await this.cacheManager.del(`otp:${email}`);
        await this.cacheManager.del(`otp_attempts:${email}`);
        const resetToken = crypto.randomBytes(32).toString('hex');
        await this.cacheManager.set(`reset_token:${email}`, resetToken, 5 * 60 * 1000);
        return { message: 'Xác thực OTP thành công!', resetToken };
    }
    // ════════════════════════════════════════════════════════════
    // 10. ĐẶT LẠI MẬT KHẨU MỚI
    // ════════════════════════════════════════════════════════════
    async resetPassword(email, resetToken, newPassword) {
        const cachedToken = await this.cacheManager.get(`reset_token:${email}`);
        if (!cachedToken || cachedToken !== resetToken) {
            throw new common_1.BadRequestException('Phiên đổi mật khẩu đã hết hạn hoặc không hợp lệ!');
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await this.usersService.updatePassword(email, hashedPassword);
        await this.cacheManager.del(`reset_token:${email}`);
        return { message: 'Đổi mật khẩu thành công! Bạn có thể đăng nhập.' };
    }
    // ════════════════════════════════════════════════════════════
    // 11. LẤY THÔNG TIN PROFILE
    // ════════════════════════════════════════════════════════════
    async getProfile(userId) {
        const user = await this.usersService.findById(userId);
        if (!user)
            throw new common_1.UnauthorizedException('Người dùng không tồn tại!');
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
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [typeof (_a = typeof users_service_1.UsersService !== "undefined" && users_service_1.UsersService) === "function" ? _a : Object, typeof (_b = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _b : Object, Object, typeof (_c = typeof otp_mail_service_1.OtpMailService !== "undefined" && otp_mail_service_1.OtpMailService) === "function" ? _c : Object, typeof (_d = typeof auth_token_service_1.AuthTokenService !== "undefined" && auth_token_service_1.AuthTokenService) === "function" ? _d : Object])
], AuthService);
