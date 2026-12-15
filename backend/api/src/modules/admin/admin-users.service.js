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
exports.AdminUsersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const database_1 = require("@agri-scan/database");
/**
 * Quản lý người dùng phía admin: tra cứu danh sách và đổi gói đăng ký.
 */
let AdminUsersService = class AdminUsersService {
    userModel;
    paymentModel;
    constructor(userModel, paymentModel) {
        this.userModel = userModel;
        this.paymentModel = paymentModel;
    }
    async getUsers(query) {
        const { plan, role, search, page = 1, limit = 20 } = query;
        const skip = (page - 1) * limit;
        const filter = { role: { $ne: 'ADMIN' } };
        if (plan)
            filter.plan = plan;
        if (role && role !== 'ADMIN')
            filter.role = role;
        if (search) {
            filter.$or = [
                { email: { $regex: search, $options: 'i' } },
                { fullName: { $regex: search, $options: 'i' } },
            ];
        }
        const [users, total] = await Promise.all([
            this.userModel
                .find(filter)
                .select('-password -googleId -facebookId')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            this.userModel.countDocuments(filter),
        ]);
        return {
            data: users,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async updateUserPlan(userId, plan) {
        const user = await this.userModel.findById(userId);
        if (!user)
            throw new common_1.NotFoundException('Người dùng không tồn tại!');
        if (user.role === 'ADMIN')
            throw new common_1.BadRequestException('Không thể thay đổi gói của Admin!');
        user.plan = plan;
        if (plan === 'FREE') {
            user.planExpiresAt = null;
        }
        else {
            const expirationDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
            user.planExpiresAt = expirationDate;
            // Ghi nhận payment khi admin gán gói thủ công (miễn phí / tặng)
            await this.paymentModel.create({
                userId: user._id,
                plan,
                amount: 0, // admin tặng → 0 đồng
                status: 'SUCCESS',
                method: 'ADMIN_GRANT',
            });
        }
        return user.save();
    }
};
exports.AdminUsersService = AdminUsersService;
exports.AdminUsersService = AdminUsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.User.name)),
    __param(1, (0, mongoose_1.InjectModel)(database_1.Payment.name)),
    __metadata("design:paramtypes", [Object, Object])
], AdminUsersService);
