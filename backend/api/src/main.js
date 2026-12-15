"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const express = __importStar(require("express"));
const fs_1 = require("fs");
const path_1 = require("path");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const port = Number(configService.get('PORT', '4000'));
    const uploadDir = configService.get('LOCAL_UPLOAD_DIR', (0, path_1.join)(process.cwd(), 'uploads'));
    (0, fs_1.mkdirSync)(uploadDir, { recursive: true });
    app.use('/uploads', express.static(uploadDir));
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [configService.getOrThrow('RABBITMQ_URL')],
            queue: 'scan_queue',
            queueOptions: { durable: true },
            noAck: false, // Bắt buộc false để manual ack/nack hoạt động
            prefetchCount: 1, // AI nặng — xử lý tuần tự từng ảnh
        },
    });
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [configService.getOrThrow('RABBITMQ_URL')],
            queue: 'chat_queue',
            queueOptions: { durable: true },
            noAck: false,
            prefetchCount: 5,
        },
    });
    app.setGlobalPrefix('api');
    const allowedOrigins = [
        'http://localhost:8081', // Expo Web
        'http://localhost:3000', // Next.js dev
        ...(configService.get('WEB_ORIGIN', '')
            .split(',')
            .map((origin) => origin.trim())
            .filter(Boolean)),
    ];
    app.enableCors({
        origin: allowedOrigins,
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        credentials: true,
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    // Phải gọi trước app.listen() để RabbitMQ consumers sẵn sàng
    // trước khi nhận HTTP request
    await app.startAllMicroservices();
    await app.listen(port);
    console.log(`🚀 Backend Agri-Scan AI đang chạy tại: http://localhost:${port}`);
    console.log(`📨 RabbitMQ consumers đã sẵn sàng: scan_queue | chat_queue`);
}
void bootstrap();
