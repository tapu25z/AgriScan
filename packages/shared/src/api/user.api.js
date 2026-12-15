"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userApi = void 0;
const axios_client_1 = require("./axios-client");
exports.userApi = {
    upgradePlan: async (plan) => {
        const response = await axios_client_1.axiosClient.post('/users/upgrade', { plan });
        return response.data;
    },
};
