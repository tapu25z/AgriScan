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
exports.AdminFeedbackService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const database_1 = require("@agri-scan/database");
/**
 * Feedback: người dùng gửi/xem lại phản hồi của mình, admin xem danh sách và trả lời.
 */
let AdminFeedbackService = class AdminFeedbackService {
    feedbackModel;
    constructor(feedbackModel) {
        this.feedbackModel = feedbackModel;
    }
    async submitFeedback(userId, data) {
        const feedback = await this.feedbackModel.create({
            userId: new mongoose_2.Types.ObjectId(userId),
            ...data,
        });
        return { message: 'Cảm ơn bạn đã gửi phản hồi!', id: feedback._id };
    }
    async getFeedbacks(status, page = 1, limit = 20) {
        const filter = {};
        if (status)
            filter.status = status;
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.feedbackModel
                .find(filter)
                .populate('userId', 'email fullName')
                .populate('repliedBy', 'email fullName')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            this.feedbackModel.countDocuments(filter),
        ]);
        return {
            data,
            pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    async replyFeedback(feedbackId, adminId, reply) {
        const feedback = await this.feedbackModel.findById(feedbackId);
        if (!feedback)
            throw new common_1.NotFoundException('Không tìm thấy feedback này!');
        if (feedback.status === 'REPLIED') {
            throw new common_1.BadRequestException('Feedback này đã được trả lời!');
        }
        feedback.adminReply = reply;
        feedback.repliedBy = new mongoose_2.Types.ObjectId(adminId);
        feedback.repliedAt = new Date();
        feedback.status = 'REPLIED';
        await feedback.save();
        return { message: 'Đã trả lời feedback thành công!' };
    }
    // Lấy danh sách feedback của riêng 1 User
    async getUserFeedbacks(userId, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const filter = { userId: new mongoose_2.Types.ObjectId(userId) };
        const [data, total] = await Promise.all([
            this.feedbackModel
                .find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            this.feedbackModel.countDocuments(filter),
        ]);
        return {
            data,
            pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
};
exports.AdminFeedbackService = AdminFeedbackService;
exports.AdminFeedbackService = AdminFeedbackService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.Feedback.name)),
    __metadata("design:paramtypes", [Object])
], AdminFeedbackService);
