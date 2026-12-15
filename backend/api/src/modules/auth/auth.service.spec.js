"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const jwt_1 = require("@nestjs/jwt");
const cache_manager_1 = require("@nestjs/cache-manager");
const auth_service_1 = require("./auth.service");
const otp_mail_service_1 = require("./otp-mail.service");
const auth_token_service_1 = require("./auth-token.service");
const users_service_1 = require("../users/users.service");
describe('AuthService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                auth_service_1.AuthService,
                { provide: users_service_1.UsersService, useValue: {} },
                { provide: jwt_1.JwtService, useValue: {} },
                { provide: cache_manager_1.CACHE_MANAGER, useValue: {} },
                { provide: otp_mail_service_1.OtpMailService, useValue: {} },
                { provide: auth_token_service_1.AuthTokenService, useValue: {} },
            ],
        }).compile();
        service = module.get(auth_service_1.AuthService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
