import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailerModule } from '@nestjs-modules/mailer';
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { OtpMailService } from './otp-mail.service';
import { AuthTokenService } from './auth-token.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { GoogleStrategy } from './strategies/google.strategy';
import { FacebookStrategy } from './strategies/facebook.strategy';

@Module({
  imports: [
    UsersModule,

    // PassportModule cần thiết để AuthGuard('google') và AuthGuard('facebook') hoạt động
    PassportModule.register({ defaultStrategy: 'jwt' }),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '15m' },
      }),
    }),

    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        transport: {
          host: configService.get<string>('SMTP_HOST', 'localhost'),
          port: Number(configService.get<string>('SMTP_PORT', '1025')),
          secure: process.env.MAIL_SECURE === 'true',
          ...(configService.get<string>('SMTP_USER') &&
          configService.get<string>('SMTP_PASS')
            ? {
                auth: {
                  user: configService.get<string>('SMTP_USER'),
                  pass: configService.get<string>('SMTP_PASS'),
                },
              }
            : {}),
        },
        defaults: {
          from: '"Agri-Scan AI" <noreply@agriscan.ai>',
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    OtpMailService,
    AuthTokenService,
    JwtStrategy,
    GoogleStrategy, // ✅ THÊM MỚI
    FacebookStrategy, // ✅ THÊM MỚI
  ],
})
export class AuthModule {}
