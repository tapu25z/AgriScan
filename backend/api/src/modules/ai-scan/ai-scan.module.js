"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiScanModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const microservices_1 = require("@nestjs/microservices");
const config_1 = require("@nestjs/config");
const ai_scan_controller_1 = require("./ai-scan.controller");
const ai_scan_service_1 = require("./ai-scan.service");
const ai_scan_consumer_1 = require("./ai-scan.consumer");
const database_1 = require("@agri-scan/database");
const plants_module_1 = require("../plants/plants.module");
const upload_module_1 = require("../upload/upload.module");
let AiScanModule = class AiScanModule {
};
exports.AiScanModule = AiScanModule;
exports.AiScanModule = AiScanModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: database_1.ScanHistory.name, schema: database_1.ScanHistorySchema },
                { name: database_1.ChatHistory.name, schema: database_1.ChatHistorySchema },
                { name: database_1.User.name, schema: database_1.UserSchema },
            ]),
            microservices_1.ClientsModule.registerAsync([
                {
                    name: 'SCAN_SERVICE',
                    imports: [config_1.ConfigModule],
                    useFactory: (configService) => ({
                        transport: microservices_1.Transport.RMQ,
                        options: {
                            urls: [configService.getOrThrow('RABBITMQ_URL')],
                            queue: 'scan_queue',
                            queueOptions: { durable: true },
                            prefetchCount: 1,
                        },
                    }),
                    inject: [config_1.ConfigService],
                },
                {
                    name: 'CHAT_SERVICE',
                    imports: [config_1.ConfigModule],
                    useFactory: (configService) => ({
                        transport: microservices_1.Transport.RMQ,
                        options: {
                            urls: [configService.getOrThrow('RABBITMQ_URL')],
                            queue: 'chat_queue',
                            queueOptions: { durable: true },
                            prefetchCount: 5,
                        },
                    }),
                    inject: [config_1.ConfigService],
                },
            ]),
            config_1.ConfigModule,
            plants_module_1.PlantsModule,
            upload_module_1.UploadModule,
        ],
        // ═══════════════════════════════════════════════════════════════
        // REVERT: AiScanConsumer PHẢI nằm trong controllers[], KHÔNG phải providers[].
        //
        // Trong NestJS hybrid app, microservice server chỉ scan @EventPattern
        // và @MessagePattern từ các class trong controllers[].
        // Nếu để trong providers[] → server không tìm thấy handler
        // → "An unsupported event was received" → message bị nack ngay lập tức.
        //
        // providers[] dùng để inject dependency (service, repository, helper...),
        // không dùng cho message handler.
        // ═══════════════════════════════════════════════════════════════
        controllers: [
            ai_scan_controller_1.AiScanController, // HTTP routes: POST /scan/analyze, GET /scan/history...
            ai_scan_consumer_1.AiScanConsumer, // RabbitMQ handlers: @EventPattern('scan.image.requested'), @EventPattern('chat.message.requested')
        ],
        providers: [ai_scan_service_1.AiScanService],
    })
], AiScanModule);
