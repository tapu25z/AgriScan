"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherModule = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const database_1 = require("@agri-scan/database");
const Weather_controller_1 = require("./Weather.controller");
const Weather_service_1 = require("./Weather.service");
let WeatherModule = class WeatherModule {
};
exports.WeatherModule = WeatherModule;
exports.WeatherModule = WeatherModule = __decorate([
    (0, common_1.Module)({
        imports: [
            axios_1.HttpModule.register({
                timeout: 10000,
                maxRedirects: 3,
            }),
            // ConfigModule để inject ConfigService vào Service (đọc OWM_API_KEY)
            config_1.ConfigModule,
            // Đăng ký WeatherRule Schema với Mongoose
            mongoose_1.MongooseModule.forFeature([
                { name: database_1.WeatherRule.name, schema: database_1.WeatherRuleSchema },
            ]),
        ],
        controllers: [Weather_controller_1.WeatherController],
        providers: [Weather_service_1.WeatherService],
        exports: [Weather_service_1.WeatherService], // Export để các module khác có thể dùng nếu cần
    })
], WeatherModule);
