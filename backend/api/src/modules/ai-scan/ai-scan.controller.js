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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiScanController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const ai_scan_service_1 = require("./ai-scan.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let AiScanController = class AiScanController {
    aiScanService;
    constructor(aiScanService) {
        this.aiScanService = aiScanService;
    }
    async analyzePlantImage(file, req) {
        const userId = req.user.userId;
        return this.aiScanService.processImageAndDiagnose(userId, file);
    }
    async chatWithAi(req, question, label, sessionId) {
        const userId = req.user.userId;
        return this.aiScanService.askVirtualAssistant(userId, question, label, sessionId);
    }
    // 🔥 THÊM MỚI: API riêng cho Khách vãng lai (Không cần Auth)
    async guestChatWithAi(question, label) {
        // Truyền null vào userId để Service hiểu đây là khách
        return this.aiScanService.askVirtualAssistant(null, question, label);
    }
    // @UseGuards(JwtAuthGuard)
    // @Get('history')
    // @Get('chat/history')
    // async getChatHistory(@Req() req: AuthenticatedRequest) {
    //   const userId = req.user.userId;
    //   return this.aiScanService.getUserChatHistory(userId);
    // }
    // 1. API lấy danh sách Lịch sử Quét ảnh (Scan)
    async getScanHistoryList(req) {
        const userId = req.user.userId;
        return this.aiScanService.getUserScanHistory(userId); // Gọi đúng hàm Scan
    }
    // 2. API lấy danh sách Lịch sử Trò chuyện (Chat)
    async getChatHistory(req) {
        const userId = req.user.userId;
        return this.aiScanService.getUserChatHistory(userId); // Gọi đúng hàm Chat
    }
    async getChatStatus(req, sessionId) {
        const userId = req.user.userId;
        return this.aiScanService.getChatMessageStatus(userId, sessionId);
    }
    async getScanDetail(req, scanId) {
        const userId = req.user.userId;
        return this.aiScanService.getScanDetail(userId, scanId);
    }
    async getScanStatus(req, scanId) {
        const userId = req.user.userId;
        return this.aiScanService.getScanStatus(userId, scanId);
    }
    async getSessionMessages(req, sessionId) {
        const userId = req.user.userId;
        return this.aiScanService.getSessionMessages(userId, sessionId);
    }
    async submitFeedback(scanId, isAccurate) {
        return this.aiScanService.updateAccuracyFeedback(scanId, isAccurate);
    }
};
exports.AiScanController = AiScanController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard) // Bắt buộc đăng nhập
    ,
    (0, common_1.Post)('analyze'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
    __param(0, (0, common_1.UploadedFile)(new common_1.ParseFilePipe({
        validators: [
            new common_1.MaxFileSizeValidator({ maxSize: 10485760 }),
            new common_1.FileTypeValidator({ fileType: /(jpg|jpeg|png|webp|heic)$/i }),
        ],
    }))),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof Express !== "undefined" && (_b = Express.Multer) !== void 0 && _b.File) === "function" ? _c : Object, Object]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "analyzePlantImage", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard) // Bắt buộc đăng nhập
    ,
    (0, common_1.Post)('chat'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)('question')),
    __param(2, (0, common_1.Body)('label')),
    __param(3, (0, common_1.Body)('sessionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "chatWithAi", null);
__decorate([
    (0, common_1.Post)('guest-chat'),
    __param(0, (0, common_1.Body)('question')),
    __param(1, (0, common_1.Body)('label')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "guestChatWithAi", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('history'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "getScanHistoryList", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('chat/history'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "getChatHistory", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('chat/sessions/:sessionId/status'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('sessionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "getChatStatus", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('history/:id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "getScanDetail", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('status/:scanId'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('scanId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "getScanStatus", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('chat/sessions/:sessionId'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('sessionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "getSessionMessages", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Patch)('history/:id/feedback'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('isAccurate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], AiScanController.prototype, "submitFeedback", null);
exports.AiScanController = AiScanController = __decorate([
    (0, common_1.Controller)('scan')
    // ĐÃ GỠ @UseGuards() Ở ĐÂY ĐỂ PHÂN QUYỀN XUỐNG TỪNG HÀM
    ,
    __metadata("design:paramtypes", [typeof (_a = typeof ai_scan_service_1.AiScanService !== "undefined" && ai_scan_service_1.AiScanService) === "function" ? _a : Object])
], AiScanController);
