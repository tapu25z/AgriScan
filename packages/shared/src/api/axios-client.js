"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.axiosClient = void 0;
const axios_1 = __importDefault(require("axios"));
const token_manager_1 = require("./token-manager");
const BASE_URL = (typeof process !== 'undefined' &&
    (process.env.EXPO_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_URL)) ||
    'http://localhost:4000';
exports.axiosClient = axios_1.default.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 125000,
});
// Upload file ảnh (multipart/form-data)
exports.axiosClient.upload = function (url, data, config) {
    return this.post(url, data, {
        ...config,
        headers: {
            ...config?.headers,
            "Content-Type": "multipart/form-data",
        },
    });
};
// Interceptor: Tự động gắn Access Token vào mọi request
exports.axiosClient.interceptors.request.use(async (config) => {
    const storage = (0, token_manager_1.getTokenStorage)();
    if (storage) {
        const accessToken = await storage.getAccessToken();
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
    }
    return config;
});
// Interceptor: Tự động refresh token khi gặp lỗi 401
exports.axiosClient.interceptors.response.use((response) => response, async (error) => {
    const originalRequest = error.config;
    const storage = (0, token_manager_1.getTokenStorage)();
    if (error.response?.status === 401 &&
        !originalRequest._retry &&
        originalRequest.url !== "/api/auth/refresh") {
        originalRequest._retry = true;
        try {
            const refreshToken = await storage?.getRefreshToken();
            if (!refreshToken)
                throw new Error("Không có Refresh Token");
            const res = await axios_1.default.post(`${BASE_URL}/api/auth/refresh`, {
                refreshToken,
            });
            const { accessToken, refreshToken: newRefreshToken } = res.data;
            await storage?.saveTokens(accessToken, newRefreshToken);
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return (0, exports.axiosClient)(originalRequest);
        }
        catch (refreshError) {
            await storage?.clearTokens();
            return Promise.reject(refreshError);
        }
    }
    return Promise.reject(error);
});
