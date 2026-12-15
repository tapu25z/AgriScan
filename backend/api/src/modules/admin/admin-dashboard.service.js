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
exports.AdminDashboardService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const database_1 = require("@agri-scan/database");
/**
 * Tổng quan dashboard admin: số user, doanh thu, feedback chờ xử lý, tổng lượt quét.
 */
let AdminDashboardService = class AdminDashboardService {
    userModel;
    feedbackModel;
    paymentModel;
    scanHistoryModel;
    constructor(userModel, feedbackModel, paymentModel, scanHistoryModel) {
        this.userModel = userModel;
        this.feedbackModel = feedbackModel;
        this.paymentModel = paymentModel;
        this.scanHistoryModel = scanHistoryModel;
    }
    async getDashboard() {
        const now = new Date();
        const todayStart = new Date(now);
        todayStart.setHours(0, 0, 0, 0); // Mutate bản copy, không mutate now
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const [totalUsers, newUsersToday, newUsersThisMonth, totalPremium, totalVip, totalFree, pendingFeedbacks, totalRevenue, revenueThisMonth, totalScans,] = await Promise.all([
            this.userModel.countDocuments({ role: { $ne: 'ADMIN' } }),
            this.userModel.countDocuments({
                role: { $ne: 'ADMIN' },
                createdAt: { $gte: todayStart },
            }),
            this.userModel.countDocuments({
                role: { $ne: 'ADMIN' },
                createdAt: { $gte: monthStart },
            }),
            this.userModel.countDocuments({ plan: 'PREMIUM' }),
            this.userModel.countDocuments({ plan: 'VIP' }),
            this.userModel.countDocuments({ plan: 'FREE', role: { $ne: 'ADMIN' } }),
            this.feedbackModel.countDocuments({ status: 'PENDING' }),
            this.paymentModel.aggregate([
                { $match: { status: 'SUCCESS' } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            this.paymentModel.aggregate([
                {
                    $match: {
                        status: 'SUCCESS',
                        createdAt: { $gte: monthStart },
                    },
                },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            this.scanHistoryModel.countDocuments(),
        ]);
        return {
            users: {
                total: totalUsers,
                newToday: newUsersToday,
                newThisMonth: newUsersThisMonth,
                byPlan: { FREE: totalFree, PREMIUM: totalPremium, VIP: totalVip },
            },
            revenue: {
                total: totalRevenue[0]?.total ?? 0,
                thisMonth: revenueThisMonth[0]?.total ?? 0,
            },
            pendingFeedbacks,
            totalScans,
        };
    }
};
exports.AdminDashboardService = AdminDashboardService;
exports.AdminDashboardService = AdminDashboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.User.name)),
    __param(1, (0, mongoose_1.InjectModel)(database_1.Feedback.name)),
    __param(2, (0, mongoose_1.InjectModel)(database_1.Payment.name)),
    __param(3, (0, mongoose_1.InjectModel)(database_1.ScanHistory.name)),
    __metadata("design:paramtypes", [Object, Object, Object, Object])
], AdminDashboardService);
