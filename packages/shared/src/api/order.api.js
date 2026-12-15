"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderApi = void 0;
const axios_client_1 = require("./axios-client");
const api_constants_1 = require("../constants/api.constants");
exports.orderApi = {
    createOrder: async (data) => {
        const response = await axios_client_1.axiosClient.post(api_constants_1.API_ENDPOINTS.ORDERS.BASE, data);
        return response.data;
    },
    getMyOrders: async (page = 1, limit = 10) => {
        const response = await axios_client_1.axiosClient.get(api_constants_1.API_ENDPOINTS.ORDERS.MY_ORDERS, {
            params: { page, limit },
        });
        return response.data;
    },
    getShopOrders: async (page = 1, limit = 10) => {
        const response = await axios_client_1.axiosClient.get(api_constants_1.API_ENDPOINTS.ORDERS.SHOP_ORDERS, {
            params: { page, limit },
        });
        return response.data;
    },
    updateOrderStatus: async (orderId, status, cancelReason) => {
        const response = await axios_client_1.axiosClient.patch(api_constants_1.API_ENDPOINTS.ORDERS.STATUS(orderId), {
            status,
            cancelReason,
        });
        return response.data;
    },
};
