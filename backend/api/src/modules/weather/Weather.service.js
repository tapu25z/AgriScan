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
var WeatherService_1;
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherService = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const rxjs_1 = require("rxjs");
const database_1 = require("@agri-scan/database");
const error_util_1 = require("../../common/utils/error.util");
let WeatherService = WeatherService_1 = class WeatherService {
    httpService;
    configService;
    weatherRuleModel;
    logger = new common_1.Logger(WeatherService_1.name);
    OWM_BASE_URL = 'https://api.openweathermap.org/data/3.0';
    constructor(httpService, configService, weatherRuleModel) {
        this.httpService = httpService;
        this.configService = configService;
        this.weatherRuleModel = weatherRuleModel;
    }
    /**
     * Hàm chính: Lấy dữ liệu thời tiết từ OWM và tạo lời khuyên nông nghiệp
     * @param lat Vĩ độ
     * @param lon Kinh độ
     * @param category Loại cây trồng ('ALL' | 'FRUIT' | 'FLOWER' | 'VEGETABLE')
     */
    async getWeatherAndAdvice(lat, lon, category = 'ALL') {
        // --- BƯỚC 1: Song song hóa I/O - Gọi OWM API và query DB cùng lúc ---
        const [owmData, rules] = await Promise.all([
            this.fetchFromOpenWeatherMap(lat, lon),
            this.fetchActiveRules(category),
        ]);
        // --- BƯỚC 2: Format dữ liệu thô thành dạng gọn gàng cho Frontend ---
        const formattedWeather = this.formatWeatherData(owmData);
        // --- BƯỚC 3: Chạy Rule Engine để sinh lời khuyên ---
        const advices = this.runRuleEngine(owmData, rules);
        return {
            location: {
                lat: owmData.lat,
                lon: owmData.lon,
                timezone: owmData.timezone,
            },
            weatherData: formattedWeather,
            advices,
            rules,
        };
    }
    // ============================================================
    // PRIVATE METHODS: Tách biệt từng bước logic
    // ============================================================
    /**
     * Gọi OpenWeatherMap One Call API 3.0
     * Loại bỏ minutely và alerts để giảm payload
     */
    async fetchFromOpenWeatherMap(lat, lon) {
        const apiKey = this.configService.get('OWM_API_KEY');
        if (!apiKey) {
            throw new common_1.InternalServerErrorException('OWM_API_KEY chưa được cấu hình trong file .env');
        }
        try {
            const url = `${this.OWM_BASE_URL}/onecall`;
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url, {
                params: {
                    lat,
                    lon,
                    appid: apiKey,
                    exclude: 'minutely,alerts',
                    units: 'metric', // Celsius, m/s
                },
            }));
            return data;
        }
        catch (error) {
            this.logger.error(`Lỗi khi gọi OpenWeatherMap API: ${(0, error_util_1.getErrorMessage)(error)}`, (0, error_util_1.getErrorStack)(error));
            throw new common_1.InternalServerErrorException('Không thể kết nối đến dịch vụ thời tiết. Vui lòng thử lại.');
        }
    }
    /**
     * Lấy tất cả các luật đang active từ DB,
     * lọc theo category của người dùng (bao gồm luật 'ALL')
     */
    async fetchActiveRules(category) {
        try {
            // Lấy luật áp dụng cho tất cả ('ALL') VÀ luật riêng cho category được chọn
            const targetCategories = category === 'ALL' ? ['ALL'] : ['ALL', category];
            return this.weatherRuleModel
                .find({
                isActive: true,
                targetCategory: { $in: targetCategories },
            })
                .sort({ priority: -1 }) // Ưu tiên cao nhất lên trước
                .lean()
                .exec();
        }
        catch (error) {
            this.logger.error(`Lỗi khi truy vấn WeatherRule: ${(0, error_util_1.getErrorMessage)(error)}`);
            return []; // Trả về mảng rỗng thay vì crash - vẫn trả được dữ liệu thời tiết
        }
    }
    /**
     * Format dữ liệu thô từ OWM thành cấu trúc gọn hơn cho Frontend
     */
    formatWeatherData(raw) {
        const current = {
            timestamp: raw.current.dt,
            temp: raw.current.temp,
            feelsLike: raw.current.feels_like,
            humidity: raw.current.humidity,
            uvi: raw.current.uvi,
            windSpeed: raw.current.wind_speed,
            weatherMain: raw.current.weather[0]?.main ?? 'Unknown',
            weatherDescription: raw.current.weather[0]?.description ?? '',
            weatherIcon: raw.current.weather[0]?.icon ?? '',
            sunrise: raw.current.sunrise, // BẠN TỪNG THIẾU DÒNG NÀY
            sunset: raw.current.sunset,
            pressure: raw.current.pressure,
            windGust: raw.current.wind_gust || 0,
            windDeg: raw.current.wind_deg,
            dewPoint: raw.current.dew_point,
            visibility: raw.current.visibility,
        };
        // Lấy 24 phần tử đầu tiên từ mảng hourly (24 giờ tới)
        const hourly = raw.hourly
            .slice(0, 24)
            .map((h) => ({
            timestamp: h.dt,
            temp: h.temp,
            humidity: h.humidity,
            pop: Math.round(h.pop * 100), // Đổi 0.0-1.0 → 0-100 (%) cho dễ hiển thị
            windSpeed: h.wind_speed,
            weatherIcon: h.weather[0]?.icon ?? '',
            uvi: h.uvi, // PHẢI CÓ DÒNG NÀY THÌ UV MỚI NHẢY
            pressure: h.pressure, // PHẢI CÓ DÒNG NÀY THÌ ÁP SUẤT MỚI NHẢY
        }));
        // Lấy 8 ngày tới từ mảng daily
        const daily = raw.daily.slice(0, 8).map((d) => ({
            timestamp: d.dt,
            tempDay: d.temp.day,
            tempMin: d.temp.min,
            tempMax: d.temp.max,
            humidity: d.humidity,
            pop: Math.round(d.pop * 100),
            windSpeed: d.wind_speed,
            uvi: d.uvi,
            weatherMain: d.weather[0]?.main ?? 'Unknown',
            weatherIcon: d.weather[0]?.icon ?? '',
            summary: d.summary || 'Không có tóm tắt', // GÁN DỮ LIỆU VÀO ĐÂY
            moonPhase: d.moon_phase, // GÁN DỮ LIỆU VÀO ĐÂY
            sunrise: d.sunrise, // 🔥 THÊM DÒNG NÀY (Để lấy giờ mặt trời mọc)
            sunset: d.sunset,
        }));
        return { current, hourly, daily };
    }
    // ============================================================
    // ★ RULE ENGINE - THUẬT TOÁN CHÍNH ★
    //
    // Cơ chế hoạt động (Pattern: Data-Driven Rule Evaluation):
    //
    // 1. Tập hợp "điểm dữ liệu" đại diện từ dữ liệu thời tiết
    //    - current: 1 điểm (thời tiết hiện tại)
    //    - hourly: Lấy điểm tệ nhất (pop cao nhất, humidity cao nhất)
    //    - daily: Lấy ngày hôm nay (index 0)
    //
    // 2. Với mỗi Rule, tìm "điểm dữ liệu" phù hợp (theo dataSource)
    //
    // 3. Kiểm tra MỖI FIELD trong conditions (AND logic):
    //    - Nếu TẤT CẢ các field của conditions đều thỏa mãn → Rule kích hoạt
    //    - Nếu BẤT KỲ field nào không thỏa mãn → Rule bị bỏ qua
    //
    // 4. Dedup bằng Set<title> để tránh lời khuyên lặp lại
    // ============================================================
    runRuleEngine(owmData, rules) {
        const triggeredAdvices = [];
        const triggeredTitles = new Set(); // Guard chống duplicate
        // --- Chuẩn bị "điểm dữ liệu" đại diện cho từng dataSource ---
        // current: Trực tiếp từ dữ liệu hiện tại
        const currentDataPoint = {
            temp: owmData.current.temp,
            humidity: owmData.current.humidity,
            windSpeed: owmData.current.wind_speed,
            uvi: owmData.current.uvi,
            pop: 0, // current không có pop
            weatherMain: owmData.current.weather[0]?.main ?? '',
        };
        // hourly: Lấy "worst case" trong 24h tới (scenario tệ nhất)
        // Giúp cảnh báo sớm trước khi điều kiện xấu xảy ra
        const hourlyWorstCase = owmData.hourly.slice(0, 24).reduce((worst, h) => ({
            temp: Math.max(worst.temp, h.temp), // Temp cao nhất
            humidity: Math.max(worst.humidity, h.humidity), // Humidity cao nhất
            windSpeed: Math.max(worst.windSpeed, h.wind_speed), // Gió mạnh nhất
            uvi: worst.uvi, // UVI không có trong hourly của OWM free
            pop: Math.max(worst.pop, h.pop), // Xác suất mưa cao nhất
            weatherMain: h.pop > worst.pop ? (h.weather[0]?.main ?? '') : worst.weatherMain,
        }), {
            temp: -Infinity,
            humidity: 0,
            windSpeed: 0,
            uvi: 0,
            pop: 0,
            weatherMain: '',
        });
        // daily: Chỉ lấy ngày hôm nay (index 0) cho daily rules
        const todayDailyData = owmData.daily[0];
        const dailyDataPoint = todayDailyData
            ? {
                temp: todayDailyData.temp.day,
                humidity: todayDailyData.humidity,
                windSpeed: todayDailyData.wind_speed,
                uvi: todayDailyData.uvi,
                pop: todayDailyData.pop,
                weatherMain: todayDailyData.weather[0]?.main ?? '',
            }
            : null;
        // --- Duyệt qua từng Rule và kiểm tra điều kiện ---
        for (const rule of rules) {
            // Bước 1: Tìm điểm dữ liệu phù hợp với dataSource của rule
            let dataPoint = null;
            if (rule.dataSource === 'current') {
                dataPoint = currentDataPoint;
            }
            else if (rule.dataSource === 'hourly') {
                dataPoint = hourlyWorstCase;
            }
            else if (rule.dataSource === 'daily') {
                dataPoint = dailyDataPoint;
            }
            // Bỏ qua nếu không có data cho nguồn này
            if (!dataPoint)
                continue;
            // Bước 2: Kiểm tra điều kiện (AND logic - mọi field đều phải thỏa mãn)
            const isTriggered = this.evaluateConditions(rule.conditions, dataPoint);
            // Bước 3: Nếu kích hoạt và chưa có trong danh sách → thêm vào
            if (isTriggered && !triggeredTitles.has(rule.title)) {
                triggeredTitles.add(rule.title);
                triggeredAdvices.push({
                    adviceType: rule.adviceType,
                    title: rule.title,
                    message: rule.message,
                    priority: rule.priority,
                });
            }
        }
        // Sắp xếp lời khuyên: WARNING trước, sau đó theo priority giảm dần
        const adviceTypeOrder = { WARNING: 0, RECOMMEND: 1, INFO: 2 };
        return triggeredAdvices.sort((a, b) => {
            const typeOrder = adviceTypeOrder[a.adviceType] - adviceTypeOrder[b.adviceType];
            if (typeOrder !== 0)
                return typeOrder;
            return b.priority - a.priority;
        });
    }
    /**
     * Kiểm tra một tập conditions có thỏa mãn với dataPoint không.
     * Logic: AND - chỉ cần 1 điều kiện không khớp → return false ngay
     * (Short-circuit evaluation)
     */
    evaluateConditions(conditions, dataPoint) {
        const c = conditions;
        // Nhiệt độ
        if (c.minTemp !== undefined && dataPoint.temp < c.minTemp)
            return false;
        if (c.maxTemp !== undefined && dataPoint.temp > c.maxTemp)
            return false;
        // Độ ẩm
        if (c.minHumidity !== undefined && dataPoint.humidity < c.minHumidity)
            return false;
        if (c.maxHumidity !== undefined && dataPoint.humidity > c.maxHumidity)
            return false;
        // Xác suất mưa (pop từ OWM là 0.0 - 1.0)
        if (c.minPop !== undefined && dataPoint.pop < c.minPop)
            return false;
        // Tốc độ gió
        if (c.maxWindSpeed !== undefined && dataPoint.windSpeed > c.maxWindSpeed)
            return false;
        if (c.minWindSpeed !== undefined && dataPoint.windSpeed < c.minWindSpeed)
            return false;
        // Loại thời tiết chính (so sánh case-insensitive)
        if (c.weatherMain !== undefined &&
            dataPoint.weatherMain.toLowerCase() !== c.weatherMain.toLowerCase()) {
            return false;
        }
        // Chỉ số UV
        if (c.minUvi !== undefined && dataPoint.uvi < c.minUvi)
            return false;
        // Tất cả điều kiện đều thỏa mãn
        return true;
    }
};
exports.WeatherService = WeatherService;
exports.WeatherService = WeatherService = WeatherService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, mongoose_1.InjectModel)(database_1.WeatherRule.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _a : Object, typeof (_b = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _b : Object, typeof (_c = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _c : Object])
], WeatherService);
