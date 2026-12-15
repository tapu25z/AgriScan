"use strict";
// packages/shared/src/api/weather.api.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.weatherApi = void 0;
const axios_client_1 = require("./axios-client");
const api_constants_1 = require("../constants/api.constants");
exports.weatherApi = {
    /**
     * Lấy dữ liệu thời tiết chi tiết + lời khuyên nông nghiệp
     * từ tọa độ GPS và loại cây trồng của người dùng.
     *
     * @example
     * const data = await weatherApi.getWeatherAndAdvice({
     *   lat: 10.8231,
     *   lon: 106.6297,
     *   category: 'VEGETABLE',
     * });
     *
     * // Render icon OWM:
     * const iconUrl = `https://openweathermap.org/img/wn/${data.weatherData.current.weatherIcon}@2x.png`;
     */
    getWeatherAndAdvice: async (params) => {
        const res = await axios_client_1.axiosClient.get(api_constants_1.API_ENDPOINTS.WEATHER.GET_WEATHER, { params });
        return res.data; // ✅ unwrap AxiosResponse — đúng pattern của scan.api.ts
    },
};
