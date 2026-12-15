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
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const get_weather_dto_1 = require("./dto/get-weather.dto");
const Weather_service_1 = require("./Weather.service");
let WeatherController = class WeatherController {
    weatherService;
    constructor(weatherService) {
        this.weatherService = weatherService;
    }
    /**
     * GET /api/weather?lat=10.8231&lon=106.6297&category=VEGETABLE
     *
     * Trả về dữ liệu thời tiết chi tiết kết hợp lời khuyên nông nghiệp
     * phù hợp với loại cây trồng của người dùng.
     *
     * @requires JWT Authentication
     */
    async getWeatherAndAdvice(query) {
        const { lat, lon, category } = query;
        return this.weatherService.getWeatherAndAdvice(lat, lon, category);
    }
};
exports.WeatherController = WeatherController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof get_weather_dto_1.GetWeatherDto !== "undefined" && get_weather_dto_1.GetWeatherDto) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], WeatherController.prototype, "getWeatherAndAdvice", null);
exports.WeatherController = WeatherController = __decorate([
    (0, common_1.Controller)('weather'),
    __metadata("design:paramtypes", [typeof (_a = typeof Weather_service_1.WeatherService !== "undefined" && Weather_service_1.WeatherService) === "function" ? _a : Object])
], WeatherController);
