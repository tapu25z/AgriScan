"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.myGardenApi = void 0;
const axios_client_1 = require("./axios-client");
exports.myGardenApi = {
    // 1. Lấy danh sách cây đang trồng
    getUserGarden: async () => {
        const response = await axios_client_1.axiosClient.get('/api/my-garden');
        return response.data;
    },
    // 2. Thêm cây vào vườn (Gọi LLM tạo lộ trình)
    addPlantToGarden: async (payload) => {
        const response = await axios_client_1.axiosClient.post('/api/my-garden', payload);
        return response.data;
    },
    // 3. Check-in tiến trình hằng ngày
    dailyCheckIn: async (gardenId, payload) => {
        const response = await axios_client_1.axiosClient.post(`/api/my-garden/${gardenId}/check-in`, payload);
        return response.data;
    },
    // 4. Xóa cây (Bỏ cuộc / Hủy lộ trình)
    removePlant: async (gardenId) => {
        const response = await axios_client_1.axiosClient.delete(`/api/my-garden/${gardenId}`);
        return response.data;
    },
};
