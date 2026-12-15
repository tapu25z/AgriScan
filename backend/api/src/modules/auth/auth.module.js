"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const config_1 = require("@nestjs/config");
const mailer_1 = require("@nestjs-modules/mailer");
const users_module_1 = require("../users/users.module");
const auth_service_1 = require("./auth.service");
const otp_mail_service_1 = require("./otp-mail.service");
const auth_token_service_1 = require("./auth-token.service");
const auth_controller_1 = require("./auth.controller");
const jwt_strategy_1 = require("./strategies/jwt.strategy");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            users_module_1.UsersModule,
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    secret: configService.getOrThrow('JWT_SECRET'),
                    signOptions: { expiresIn: '15m' },
                }),
            }),
            mailer_1.MailerModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    transport: {
                        host: configService.get('SMTP_HOST', 'localhost'),
                        port: Number(configService.get('SMTP_PORT', '1025')),
                        secure: process.env.MAIL_SECURE === 'true',
                        ...(configService.get('SMTP_USER') &&
                            configService.get('SMTP_PASS')
                            ? {
                                auth: {
                                    user: configService.get('SMTP_USER'),
                                    pass: configService.get('SMTP_PASS'),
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
        controllers: [auth_controller_1.AuthController],
        providers: [
            auth_service_1.AuthService,
            otp_mail_service_1.OtpMailService,
            auth_token_service_1.AuthTokenService,
            jwt_strategy_1.JwtStrategy
        ],
    })
], AuthModule);
