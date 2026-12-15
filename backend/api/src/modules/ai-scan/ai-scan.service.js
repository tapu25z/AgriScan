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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var AiScanService_1;
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiScanService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const database_1 = require("@agri-scan/database");
const plants_service_1 = require("../plants/plants.service");
const error_util_1 = require("../../common/utils/error.util");
const cache_manager_1 = require("@nestjs/cache-manager");
const config_1 = require("@nestjs/config");
const microservices_1 = require("@nestjs/microservices");
const axios_1 = __importDefault(require("axios"));
const storage_service_1 = require("../upload/storage.service");
let AiScanService = AiScanService_1 = class AiScanService {
    scanHistoryModel;
    chatHistoryModel;
    userModel;
    cacheManager;
    scanClient;
    chatClient;
    plantsService;
    configService;
    storageService;
    logger = new common_1.Logger(AiScanService_1.name);
    constructor(scanHistoryModel, chatHistoryModel, userModel, cacheManager, scanClient, chatClient, plantsService, configService,
    // Tái sử dụng cùng luồng upload GCS với module Upload (không init Storage riêng)
    storageService) {
        this.scanHistoryModel = scanHistoryModel;
        this.chatHistoryModel = chatHistoryModel;
        this.userModel = userModel;
        this.cacheManager = cacheManager;
        this.scanClient = scanClient;
        this.chatClient = chatClient;
        this.plantsService = plantsService;
        this.configService = configService;
        this.storageService = storageService;
    }
    // ═══════════════════════════════════════════════════════════════
    // ROOT CAUSE FIX: ClientProxy là lazy — không tự connect khi inject.
    // Lần đầu gọi .emit() nó cố connect; nếu RabbitMQ chưa sẵn sàng
    // hoặc URL sai → throw error → bị catch → rollback quota → 500.
    // ═══════════════════════════════════════════════════════════════
    async onModuleInit() {
        try {
            await this.scanClient.connect();
            this.logger.log('[RabbitMQ] scanClient (scan_queue) connected');
        }
        catch (err) {
            this.logger.error('[RabbitMQ] scanClient connect failed:', (0, error_util_1.getErrorMessage)(err));
        }
        try {
            await this.chatClient.connect();
            this.logger.log('[RabbitMQ] chatClient (chat_queue) connected');
        }
        catch (err) {
            this.logger.error('[RabbitMQ] chatClient connect failed:', (0, error_util_1.getErrorMessage)(err));
        }
    }
    get aiServiceUrl() {
        return this.configService.get('AI_SERVICE_URL', 'http://localhost:8000');
    }
    // ==========================================
    // XỬ LÝ ẢNH (RABBITMQ)
    // ==========================================
    async processImageAndDiagnose(userId, imageFile) {
        await this.checkAndIncrementQuota(userId, 'IMAGE');
        try {
            const savedImageUrl = await this.storageService.uploadImage(imageFile, 'scans');
            const newScan = new this.scanHistoryModel({
                userId,
                imageUrl: savedImageUrl,
                aiPredictions: [],
                scannedAt: new Date(),
                status: 'PENDING',
            });
            await newScan.save();
            this.scanClient.emit('scan.image.requested', {
                scanId: newScan._id.toString(),
                userId,
                imageUrl: savedImageUrl,
            });
            return {
                scanHistoryId: newScan._id,
                imageUrl: savedImageUrl,
                status: 'PROCESSING',
                message: 'Ảnh đang được hệ thống phân tích, kết quả sẽ cập nhật sau giây lát...',
            };
        }
        catch (error) {
            this.logger.error('Lỗi khi đẩy task scan vào queue:', (0, error_util_1.getErrorMessage)(error));
            if (!(error instanceof common_1.BadRequestException) &&
                !(error instanceof common_1.UnauthorizedException)) {
                await this.userModel.findByIdAndUpdate(userId, {
                    $inc: { dailyImageCount: -1 },
                });
            }
            throw error;
        }
    }
    async getScanStatus(userId, scanId) {
        const scan = await this.scanHistoryModel
            .findOne({ _id: scanId, userId })
            .populate({
            path: 'aiPredictions.diseaseId',
            select: 'name pathogen type symptoms treatments',
        })
            .exec();
        if (!scan)
            throw new common_1.NotFoundException('Không tìm thấy lịch sử quét này!');
        if (scan.status === 'PENDING' || scan.status === 'PROCESSING') {
            return { status: 'PROCESSING', message: 'Đang phân tích...' };
        }
        if (scan.status === 'FAILED') {
            return { status: 'FAILED', message: scan.errorMessage };
        }
        return {
            status: 'COMPLETED',
            scanHistoryId: scan._id,
            imageUrl: scan.imageUrl,
            predictions: scan.aiPredictions,
            topDisease: scan.aiPredictions[0]?.diseaseId ?? null,
        };
    }
    // ==========================================
    // CHAT TRỢ LÝ ẢO (RABBITMQ)
    // ==========================================
    async askVirtualAssistant(userId, question, diseaseLabel, sessionId) {
        const finalLabel = diseaseLabel || 'Cây trồng';
        // Khách vãng lai → gọi thẳng HTTP, không qua queue
        if (!userId) {
            try {
                const aiResponse = await axios_1.default.post(`${this.aiServiceUrl}/chat`, {
                    label: finalLabel,
                    prompt: question,
                });
                return {
                    sessionId: 'guest_session',
                    question,
                    answer: aiResponse.data.answer
                        ? aiResponse.data.answer
                        : JSON.stringify(aiResponse.data),
                    status: 'COMPLETED',
                };
            }
            catch (error) {
                this.logger.error('[GUEST CHAT] AI Service error:', (0, error_util_1.getErrorMessage)(error));
                throw new common_1.InternalServerErrorException('Trợ lý ảo đang bận, vui lòng thử lại!');
            }
        }
        // Người dùng đã đăng nhập → dùng RabbitMQ
        await this.checkAndIncrementQuota(userId, 'PROMPT');
        try {
            let chatDoc = null;
            if (sessionId) {
                chatDoc = await this.chatHistoryModel.findOne({
                    _id: sessionId,
                    userId,
                });
            }
            if (!chatDoc) {
                const autoTitle = question.trim().length > 0
                    ? question.trim().slice(0, 50) +
                        (question.trim().length > 50 ? '...' : '')
                    : 'Cuộc hội thoại mới';
                chatDoc = new this.chatHistoryModel({
                    userId,
                    title: autoTitle,
                    messages: [],
                });
            }
            chatDoc.messages.push({
                role: 'user',
                content: question,
                timestamp: new Date(),
                status: 'COMPLETED',
            });
            const pendingIndex = chatDoc.messages.length;
            chatDoc.messages.push({
                role: 'ai',
                content: '__PENDING__',
                timestamp: new Date(),
                status: 'PENDING',
            });
            await chatDoc.save();
            this.chatClient.emit('chat.message.requested', {
                sessionId: chatDoc._id.toString(),
                userId,
                label: finalLabel,
                question,
                pendingMessageIndex: pendingIndex,
            });
            return {
                sessionId: chatDoc._id,
                question,
                answer: null,
                status: 'PROCESSING',
                message: 'Trợ lý đang soạn câu trả lời...',
            };
        }
        catch (error) {
            // Chỉ rollback khi là lỗi hệ thống, không rollback khi quota hết
            if (!(error instanceof common_1.BadRequestException) &&
                !(error instanceof common_1.UnauthorizedException)) {
                this.logger.error(`[CHAT] Lỗi hệ thống, hoàn lại lượt prompt cho user ${userId}: ${(0, error_util_1.getErrorMessage)(error)}`);
                await this.userModel.findByIdAndUpdate(userId, {
                    $inc: { dailyPromptCount: -1 },
                });
            }
            throw new common_1.InternalServerErrorException('Trợ lý ảo đang bận, vui lòng thử lại sau!');
        }
    }
    // ==========================================
    // CÁC HÀM HỖ TRỢ
    // ==========================================
    async checkAndIncrementQuota(userId, type) {
        const user = await this.userModel.findById(userId);
        if (!user)
            throw new common_1.UnauthorizedException('Không tìm thấy người dùng');
        const today = new Date();
        const lastReset = new Date(user.lastResetDate);
        if (lastReset.toDateString() !== today.toDateString()) {
            await this.userModel.findByIdAndUpdate(userId, {
                $set: { dailyImageCount: 0, dailyPromptCount: 0, lastResetDate: today },
            });
            user.dailyImageCount = 0;
            user.dailyPromptCount = 0;
        }
        if (user.plan !== 'FREE' &&
            user.planExpiresAt &&
            user.planExpiresAt < today) {
            await this.userModel.findByIdAndUpdate(userId, {
                $set: { plan: 'FREE', planExpiresAt: null },
            });
            user.plan = 'FREE';
        }
        const limits = {
            IMAGE: { FREE: 3, PREMIUM: 10, VIP: Infinity },
            PROMPT: { FREE: 10, PREMIUM: 50, VIP: Infinity },
        };
        const maxCount = limits[type][user.plan] ?? 3;
        const countField = type === 'IMAGE' ? 'dailyImageCount' : 'dailyPromptCount';
        if (user[countField] >= maxCount) {
            throw new common_1.BadRequestException(`Đã hết lượt sử dụng gói ${user.plan}.`);
        }
        await this.userModel.findByIdAndUpdate(userId, {
            $inc: { [countField]: 1 },
        });
    }
    async getScanDetail(userId, scanId) {
        const scan = await this.scanHistoryModel
            .findOne({ _id: scanId, userId })
            .populate('aiPredictions.diseaseId')
            .exec();
        if (!scan)
            throw new common_1.NotFoundException('Không tìm thấy lịch sử quét!');
        return scan;
    }
    async getChatMessageStatus(userId, sessionId) {
        const chatDoc = await this.chatHistoryModel
            .findOne({ _id: sessionId, userId })
            .exec();
        if (!chatDoc)
            throw new common_1.NotFoundException('Không tìm thấy phiên hội thoại!');
        const lastMessage = chatDoc.messages[chatDoc.messages.length - 1];
        if (!lastMessage)
            return { status: 'EMPTY' };
        if (lastMessage.role === 'ai' && lastMessage.status === 'PENDING') {
            return {
                status: 'PROCESSING',
                message: 'Trợ lý đang soạn câu trả lời...',
            };
        }
        return {
            status: 'COMPLETED',
            sessionId: chatDoc._id,
            answer: lastMessage.content,
            messages: chatDoc.messages,
        };
    }
    async getUserScanHistory(userId) {
        return this.scanHistoryModel
            .find({ userId })
            .populate({
            path: 'aiPredictions.diseaseId',
            select: 'name pathogen type treatments',
        })
            .sort({ scannedAt: -1 })
            .exec();
    }
    async getUserChatHistory(userId) {
        const sessions = await this.chatHistoryModel
            .find({ userId })
            .select('_id title createdAt updatedAt')
            .sort({ createdAt: -1 })
            .exec();
        return sessions.map((s) => ({
            sessionId: String(s._id),
            title: s.title,
            createdAt: s.createdAt,
            updatedAt: s.updatedAt,
        }));
    }
    async getSessionMessages(userId, sessionId) {
        const chatDoc = await this.chatHistoryModel
            .findOne({ _id: sessionId, userId })
            .exec();
        if (!chatDoc)
            return { sessionId, title: null, messages: [] };
        return {
            sessionId: chatDoc._id,
            title: chatDoc.title,
            messages: chatDoc.messages,
        };
    }
    async updateAccuracyFeedback(scanId, isAccurate) {
        const updatedScan = await this.scanHistoryModel.findByIdAndUpdate(scanId, { isAccurate }, { new: true });
        if (!updatedScan)
            throw new common_1.NotFoundException('Không tìm thấy lịch sử quét này');
        return updatedScan;
    }
};
exports.AiScanService = AiScanService;
exports.AiScanService = AiScanService = AiScanService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.ScanHistory.name)),
    __param(1, (0, mongoose_1.InjectModel)(database_1.ChatHistory.name)),
    __param(2, (0, mongoose_1.InjectModel)(database_1.User.name)),
    __param(3, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __param(4, (0, common_1.Inject)('SCAN_SERVICE')),
    __param(5, (0, common_1.Inject)('CHAT_SERVICE')),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object, typeof (_c = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _c : Object, Object, typeof (_d = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _d : Object, typeof (_e = typeof microservices_1.ClientProxy !== "undefined" && microservices_1.ClientProxy) === "function" ? _e : Object, typeof (_f = typeof plants_service_1.PlantsService !== "undefined" && plants_service_1.PlantsService) === "function" ? _f : Object, typeof (_g = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _g : Object, typeof (_h = typeof storage_service_1.StorageService !== "undefined" && storage_service_1.StorageService) === "function" ? _h : Object])
], AiScanService);
