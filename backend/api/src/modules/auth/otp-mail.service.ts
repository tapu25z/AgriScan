import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

/**
 * Sinh mã OTP và gửi email khôi phục mật khẩu.
 * Tách khỏi AuthService để template email không lẫn vào logic xác thực.
 */
@Injectable()
export class OtpMailService {
  constructor(private mailerService: MailerService) {}

  generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async sendOtpEmail(
    to: string,
    fullName: string,
    otp: string,
  ) {
    await this.mailerService.sendMail({
      to,
      subject: '🔑 Khôi phục mật khẩu - Agri-Scan AI',
      html: this.buildOtpEmailHtml(fullName, otp),
    });
  }

  private buildOtpEmailHtml(fullName: string, otp: string): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
        <h2 style="color: #2e7d32; text-align: center;">Agri-Scan AI</h2>
        <p>Xin chào <strong>${fullName}</strong>,</p>
        <p>Chúng tôi nhận được yêu cầu khôi phục mật khẩu. Vui lòng dùng mã OTP dưới đây:</p>
        <div style="background-color: #f4f4f4; padding: 15px; text-align: center; border-radius: 5px; margin: 20px 0;">
          <h1 style="color: #333; letter-spacing: 5px; margin: 0;">${otp}</h1>
        </div>
        <p style="color: red; font-size: 14px;"><em>* Mã OTP chỉ có hiệu lực trong 60 giây.</em></p>
        <p>Nếu bạn không yêu cầu thay đổi mật khẩu, hãy bỏ qua email này.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 12px; color: #888; text-align: center;">Đội ngũ Agri-Scan AI - HUTECH</p>
      </div>
    `;
  }
}
