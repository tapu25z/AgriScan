"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthTokenService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const cache_manager_1 = require("@nestjs/cache-manager");
const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;
/**
 * Cấp phát & lưu trữ access/refresh token.
 * Là nơi duy nhất biết cấu trúc khoá cache `refresh_token:<userId>`.
 */
let AuthTokenService = class AuthTokenService {
    jwtService;
    cacheManager;
    constructor(jwtService, cacheManager) {
        this.jwtService = jwtService;
        this.cacheManager = cacheManager;
    }
    async generateTokens(userId, email, fullName, plan, isPasswordSet, role) {
        const payload = { sub: userId, email, role };
        const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
        const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
        await this.cacheManager.set(this.refreshTokenKey(userId), refreshToken, REFRESH_TOKEN_TTL_MS);
        return {
            user: { id: userId, email, fullName, plan, isPasswordSet, role },
            accessToken,
            refreshToken,
        };
    }
    /** Refresh token đang được lưu cho user (undefined/null nếu đã đăng xuất). */
    async getStoredRefreshToken(userId) {
        return this.cacheManager.get(this.refreshTokenKey(userId));
    }
    /** Thu hồi refresh token (dùng khi đăng xuất). */
    async revokeRefreshToken(userId) {
        await this.cacheManager.del(this.refreshTokenKey(userId));
    }
    refreshTokenKey(userId) {
        return `refresh_token:${userId}`;
    }
};
exports.AuthTokenService = AuthTokenService;
exports.AuthTokenService = AuthTokenService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [typeof (_a = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _a : Object, Object])
], AuthTokenService);
