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
var AiScanConsumer_1;
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiScanConsumer = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
// ═══════════════════════════════════════════════════════════════
// BUG #8 FIX: Chuyển từ dynamic import sang static import.
// Dynamic import bên trong async handler gây ra:
//   1. Không được resolve ở thời điểm module load → lỗi tiềm ẩn khi bundle
//   2. Mỗi lần xử lý message đều phải require lại module → chậm không cần thiết
// ═══════════════════════════════════════════════════════════════
const form_data_1 = __importDefault(require("form-data"));
const database_1 = require("@agri-scan/database");
const plants_service_1 = require("../plants/plants.service");
const error_util_1 = require("../../common/utils/error.util");
let AiScanConsumer = AiScanConsumer_1 = class AiScanConsumer {
    scanHistoryModel;
    chatHistoryModel;
    configService;
    plantsService;
    logger = new common_1.Logger(AiScanConsumer_1.name);
    constructor(scanHistoryModel, chatHistoryModel, configService, plantsService) {
        this.scanHistoryModel = scanHistoryModel;
        this.chatHistoryModel = chatHistoryModel;
        this.configService = configService;
        this.plantsService = plantsService;
    }
    get aiServiceUrl() {
        return this.configService.get('AI_SERVICE_URL', 'http://localhost:8000');
    }
    // --------------------------------------------------
    // CONSUMER 1: Xử lý scan ảnh từ scan_queue
    // --------------------------------------------------
    async handleScanImage(data, context) {
        const channel = context.getChannelRef();
        const originalMsg = context.getMessage();
        this.logger.log(`[SCAN] Nhận scanId: ${data.scanId}`);
        try {
            await this.scanHistoryModel.findByIdAndUpdate(data.scanId, {
                $set: { status: 'PROCESSING' },
            });
            // Tải ảnh từ URL về buffer
            const imgRes = await axios_1.default.get(data.imageUrl, {
                responseType: 'arraybuffer',
                timeout: 15000,
            });
            // Gửi sang Python /predict dạng multipart/form-data
            // BUG #8 FIX: FormData đã được import static ở đầu file
            const form = new form_data_1.default();
            form.append('file', Buffer.from(imgRes.data), {
                filename: 'plant.jpg',
                contentType: 'image/jpeg',
            });
            const aiRes = await axios_1.default.post(`${this.aiServiceUrl}/predict`, form, {
                headers: form.getHeaders(),
                timeout: 60000,
            });
            const result = aiRes.data;
            if (!result.success) {
                await this.scanHistoryModel.findByIdAndUpdate(data.scanId, {
                    $set: {
                        status: 'FAILED',
                        errorMessage: result.error || 'Không nhận diện được, vui lòng chụp rõ hơn.',
                    },
                });
            }
            else {
                const disease = await this.plantsService.findDiseaseByLabel(result.yolo_label ?? '');
                if (!disease) {
                    this.logger.warn(`[SCAN] Không tìm thấy disease cho label: ${result.yolo_label}`);
                    await this.scanHistoryModel.findByIdAndUpdate(data.scanId, {
                        $set: {
                            status: 'COMPLETED',
                            aiPredictions: [],
                        },
                    });
                }
                else {
                    await this.scanHistoryModel.findByIdAndUpdate(data.scanId, {
                        $set: {
                            status: 'COMPLETED',
                            aiPredictions: [
                                {
                                    diseaseId: disease._id,
                                    confidence: result.confidence,
                                },
                            ],
                        },
                    });
                    this.logger.log(`[SCAN] Xong ${data.scanId} → ${disease.name} (${result.confidence})`);
                }
            }
            channel.ack(originalMsg);
        }
        catch (err) {
            this.logger.error(`[SCAN] Lỗi scanId: ${data.scanId}`, (0, error_util_1.getErrorStack)(err));
            await this.scanHistoryModel
                .findByIdAndUpdate(data.scanId, {
                $set: {
                    status: 'FAILED',
                    errorMessage: 'Hệ thống AI đang bận, vui lòng thử lại.',
                },
            })
                .catch(() => { });
            channel.nack(originalMsg, false, false);
        }
    }
    // --------------------------------------------------
    // CONSUMER 2: Xử lý chat từ chat_queue
    // --------------------------------------------------
    async handleChatMessage(data, context) {
        const channel = context.getChannelRef();
        const originalMsg = context.getMessage();
        this.logger.log(`[CHAT] Nhận sessionId: ${data.sessionId}`);
        try {
            const aiRes = await axios_1.default.post(`${this.aiServiceUrl}/chat`, { label: data.label, prompt: data.question }, { timeout: 60000 });
            const answerText = aiRes.data.answer
                ? aiRes.data.answer
                : JSON.stringify(aiRes.data);
            const field = `messages.${data.pendingMessageIndex}`;
            await this.chatHistoryModel.findByIdAndUpdate(data.sessionId, {
                $set: {
                    [`${field}.content`]: answerText,
                    [`${field}.status`]: 'COMPLETED',
                },
            });
            this.logger.log(`[CHAT] Xong sessionId: ${data.sessionId}`);
            channel.ack(originalMsg);
        }
        catch (err) {
            this.logger.error(`[CHAT] Lỗi sessionId: ${data.sessionId}`, (0, error_util_1.getErrorStack)(err));
            const field = `messages.${data.pendingMessageIndex}`;
            await this.chatHistoryModel
                .findByIdAndUpdate(data.sessionId, {
                $set: {
                    [`${field}.content`]: 'Xin lỗi, trợ lý đang bận. Vui lòng thử lại!',
                    [`${field}.status`]: 'FAILED',
                },
            })
                .catch(() => { });
            channel.nack(originalMsg, false, false);
        }
    }
};
exports.AiScanConsumer = AiScanConsumer;
__decorate([
    (0, microservices_1.EventPattern)('scan.image.requested'),
    __param(0, (0, microservices_1.Payload)()),
    __param(1, (0, microservices_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_e = typeof microservices_1.RmqContext !== "undefined" && microservices_1.RmqContext) === "function" ? _e : Object]),
    __metadata("design:returntype", Promise)
], AiScanConsumer.prototype, "handleScanImage", null);
__decorate([
    (0, microservices_1.EventPattern)('chat.message.requested'),
    __param(0, (0, microservices_1.Payload)()),
    __param(1, (0, microservices_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_f = typeof microservices_1.RmqContext !== "undefined" && microservices_1.RmqContext) === "function" ? _f : Object]),
    __metadata("design:returntype", Promise)
], AiScanConsumer.prototype, "handleChatMessage", null);
exports.AiScanConsumer = AiScanConsumer = AiScanConsumer_1 = __decorate([
    (0, common_1.Controller)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.ScanHistory.name)),
    __param(1, (0, mongoose_1.InjectModel)(database_1.ChatHistory.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object, typeof (_c = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _c : Object, typeof (_d = typeof plants_service_1.PlantsService !== "undefined" && plants_service_1.PlantsService) === "function" ? _d : Object])
], AiScanConsumer);
