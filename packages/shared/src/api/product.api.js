"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productApi = void 0;
const axios_client_1 = require("./axios-client");
const api_constants_1 = require("../constants/api.constants");
exports.productApi = {
    getProducts: async (params) => {
        const response = await axios_client_1.axiosClient.get(api_constants_1.API_ENDPOINTS.PRODUCTS.BASE, {
            params,
        });
        return response.data;
    },
    getProductById: async (id) => {
        const response = await axios_client_1.axiosClient.get(api_constants_1.API_ENDPOINTS.PRODUCTS.BY_ID(id));
        return response.data;
    },
    createProduct: async (data) => {
        const response = await axios_client_1.axiosClient.post(api_constants_1.API_ENDPOINTS.PRODUCTS.BASE, data);
        return response.data;
    },
    updateProduct: async (id, data) => {
        const response = await axios_client_1.axiosClient.patch(api_constants_1.API_ENDPOINTS.PRODUCTS.BY_ID(id), data);
        return response.data;
    },
    deleteProduct: async (id) => {
        const response = await axios_client_1.axiosClient.delete(api_constants_1.API_ENDPOINTS.PRODUCTS.BY_ID(id));
        return response.data;
    },
};
