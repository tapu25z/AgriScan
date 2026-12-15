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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const database_1 = require("@agri-scan/database");
const database_2 = require("@agri-scan/database");
let UsersService = class UsersService {
    paymentModel;
    userModel;
    constructor(paymentModel, userModel) {
        this.paymentModel = paymentModel;
        this.userModel = userModel;
    }
    async findByEmail(email) {
        return this.userModel.findOne({ email }).exec();
    }
    // ── Thiết lập mật khẩu cho tài khoản cũ chưa có mật khẩu ────
    async setPassword(userId, hashedPassword) {
        await this.userModel.findByIdAndUpdate(userId, {
            $set: {
                password: hashedPassword,
                isPasswordSet: true,
            },
            $addToSet: { authProviders: 'local' },
        });
    }
    // ── 4. Tìm user theo ID (nếu chưa có trong service) ─────────
    async findById(userId) {
        return this.userModel.findById(userId).exec();
    }
    async create(userData) {
        const createdUser = new this.userModel(userData);
        return createdUser.save();
    }
    async updatePassword(email, newPassword) {
        await this.userModel
            .updateOne({ email }, {
            $set: { password: newPassword, isPasswordSet: true },
            $addToSet: { authProviders: 'local' },
        })
            .exec();
    }
    // 🔥 THÊM MỚI: Hàm Mock Payment Nâng cấp gói
    async upgradePlan(userId, plan) {
        const user = await this.userModel.findById(userId);
        if (!user)
            throw new Error('User not found');
        const now = new Date();
        // Cộng thêm 30 ngày (30 * 24 * 60 * 60 * 1000)
        const expirationDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
        user.plan = plan;
        user.planExpiresAt = expirationDate;
        // Khi nâng cấp, reset luôn bộ đếm ngày hôm đó cho họ dùng thả ga
        user.dailyImageCount = 0;
        user.dailyPromptCount = 0;
        user.lastResetDate = now;
        const PLAN_PRICES = { PREMIUM: 99000, VIP: 199000 };
        await this.paymentModel.create({
            userId: user._id,
            plan,
            amount: PLAN_PRICES[plan],
            status: 'SUCCESS',
            method: 'MOCK',
        });
        return user.save();
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_2.Payment.name)),
    __param(1, (0, mongoose_1.InjectModel)(database_1.User.name)),
    __metadata("design:paramtypes", [Object, Object])
], UsersService);
