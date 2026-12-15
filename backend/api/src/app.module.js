"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const cache_manager_1 = require("@nestjs/cache-manager");
const cache_manager_redis_yet_1 = require("cache-manager-redis-yet");
const users_module_1 = require("./modules/users/users.module");
const auth_module_1 = require("./modules/auth/auth.module");
const plants_module_1 = require("./modules/plants/plants.module");
const ai_scan_module_1 = require("./modules/ai-scan/ai-scan.module");
const Weather_module_1 = require("./modules/weather/Weather.module");
const admin_module_1 = require("./modules/admin/admin.module");
const products_module_1 = require("./modules/products/products.module");
const orders_module_1 = require("./modules/orders/orders.module");
const my_garden_module_1 = require("./modules/my-garden/my-garden.module");
const upload_module_1 = require("./modules/upload/upload.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            // 1. Load .env toàn cục
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            // 2. Kết nối MongoDB
            mongoose_1.MongooseModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    uri: configService.getOrThrow('DB_URI'),
                }),
                inject: [config_1.ConfigService],
            }),
            // 3. Kết nối Redis - isGlobal: true → tất cả module con nhận CACHE_MANAGER tự động
            cache_manager_1.CacheModule.registerAsync({
                isGlobal: true,
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    store: await (0, cache_manager_redis_yet_1.redisStore)({
                        socket: {
                            host: configService.getOrThrow('REDIS_HOST'),
                            port: parseInt(configService.getOrThrow('REDIS_PORT')),
                        },
                    }),
                }),
                inject: [config_1.ConfigService],
            }),
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
            plants_module_1.PlantsModule,
            ai_scan_module_1.AiScanModule,
            Weather_module_1.WeatherModule,
            admin_module_1.AdminModule,
            products_module_1.ProductsModule,
            orders_module_1.OrdersModule,
            my_garden_module_1.MyGardenModule,
            upload_module_1.UploadModule,
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
