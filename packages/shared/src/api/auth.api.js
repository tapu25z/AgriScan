"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authApi = void 0;
const constants_1 = require("../constants");
const axios_client_1 = require("./axios-client");
exports.authApi = {
    login: async (data) => {
        const response = await axios_client_1.axiosClient.post(constants_1.API_ENDPOINTS.AUTH.LOGIN, data);
        return response.data;
    },
    register: async (data) => {
        const response = await axios_client_1.axiosClient.post(constants_1.API_ENDPOINTS.AUTH.REGISTER, data);
        return response.data;
    },
    forgotPassword: async (email) => {
        const response = await axios_client_1.axiosClient.post(constants_1.API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
        return response.data;
    },
    verifyOtp: async (email, otp) => {
        const response = await axios_client_1.axiosClient.post(constants_1.API_ENDPOINTS.AUTH.VERIFY_OTP, {
            email,
            otp,
        });
        return response.data;
    },
    resetPassword: async (data) => {
        const response = await axios_client_1.axiosClient.post(constants_1.API_ENDPOINTS.AUTH.RESET_PASSWORD, data);
        return response.data;
    },
    getProfile: async () => (await axios_client_1.axiosClient.get(constants_1.API_ENDPOINTS.AUTH.PROFILE)).data,
    logout: async () => {
        const response = await axios_client_1.axiosClient.post(constants_1.API_ENDPOINTS.AUTH.LOGOUT);
        return response.data;
    },
    setPassword: async (newPassword) => {
        const response = await axios_client_1.axiosClient.post(constants_1.API_ENDPOINTS.AUTH.SET_PASSWORD, {
            newPassword,
        });
        return response.data;
    },
};
