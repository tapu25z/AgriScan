import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as express from 'express';
import { mkdirSync } from 'fs';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = Number(configService.get<string>('PORT', '4000'));
  const uploadDir = configService.get<string>(
    'LOCAL_UPLOAD_DIR',
    join(process.cwd(), 'uploads'),
  );
  mkdirSync(uploadDir, { recursive: true });
  app.use('/uploads', express.static(uploadDir));

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [configService.getOrThrow<string>('RABBITMQ_URL')],
      queue: 'scan_queue',
      queueOptions: { durable: true },
      noAck: false, // Bắt buộc false để manual ack/nack hoạt động
      prefetchCount: 1, // AI nặng — xử lý tuần tự từng ảnh
    },
  });

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [configService.getOrThrow<string>('RABBITMQ_URL')],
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
      ...(configService.get<string>('WEB_ORIGIN', '')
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

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Phải gọi trước app.listen() để RabbitMQ consumers sẵn sàng
  // trước khi nhận HTTP request
  await app.startAllMicroservices();

  await app.listen(port);
  console.log(
    `🚀 Backend Agri-Scan AI đang chạy tại: http://localhost:${port}`,
  );
  console.log(`📨 RabbitMQ consumers đã sẵn sàng: scan_queue | chat_queue`);
}
void bootstrap();
