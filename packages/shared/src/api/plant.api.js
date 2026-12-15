"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.plantApi = void 0;
const axios_client_1 = require("./axios-client");
const constants_1 = require("../constants");
exports.plantApi = {
    /**
     * Lấy danh sách cây trồng cho trang Từ Điển (đã được APPROVED)
     */
    getAllPlants: async () => {
        const response = await axios_client_1.axiosClient.get(constants_1.API_ENDPOINTS.PLANTS.BASE);
        return response.data.map((p) => ({
            ...p,
            id: p.id ?? p._id,
        }));
    },
    /**
     * Lấy chi tiết một loại cây (bao gồm cả danh sách bệnh)
     */
    getPlantById: async (id) => {
        const response = await axios_client_1.axiosClient.get(constants_1.API_ENDPOINTS.PLANTS.BY_ID(id));
        const p = response.data;
        return { ...p, id: p.id ?? p._id };
    },
    /**
     * Đóng góp kiến thức (Tự động vào trạng thái PENDING)
     */
    contributePlant: async (data) => {
        const response = await axios_client_1.axiosClient.post('/plants/contribute', data);
        return response.data;
    },
};
