"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_ENDPOINTS = void 0;
exports.API_ENDPOINTS = {
    // Auth
    AUTH: {
        LOGIN: "/api/auth/login",
        REGISTER: "/api/auth/register",
        LOGOUT: "/api/auth/logout",
        REFRESH: "/api/auth/refresh",
        PROFILE: "/api/auth/profile",
        FORGOT_PASSWORD: "/api/auth/forgot-password",
        VERIFY_OTP: "/api/auth/verify-otp",
        RESET_PASSWORD: "/api/auth/reset-password",
        SET_PASSWORD: "/api/auth/set-password",
    },
    // Users
    USERS: {
        BASE: "/api/users",
        BY_ID: (id) => `/api/users/${id}`,
        PROFILE: "/api/users/profile",
        UPGRADE: "/api/users/upgrade",
    },
    // Plants (Từ điển thực vật học)
    PLANTS: {
        BASE: "/api/plants",
        BY_ID: (id) => `/api/plants/${id}`,
        SEARCH: "/api/plants/search",
        BY_DISEASE: (diseaseId) => `/api/plants/by-disease/${diseaseId}`,
    },
    // Diseases (Từ điển bệnh lý)
    DISEASES: {
        BASE: "/api/diseases",
        BY_ID: (id) => `/api/diseases/${id}`,
        SEARCH: "/api/diseases/search",
        BY_TYPE: (type) => `/api/diseases/by-type/${type}`,
    },
    // AI Scan (Chẩn đoán bằng AI)
    SCAN: {
        ANALYZE: "/api/scan/analyze",
        CHAT: "/api/scan/chat",
        GUEST_CHAT: "/api/scan/guest-chat",
        FEEDBACK: (id) => `/api/scan/history/${id}/feedback`,
        // FIX: Thêm endpoint polling kết quả scan ảnh (RabbitMQ async)
        STATUS: (scanId) => `/api/scan/status/${scanId}`,
    },
    // Scan History (Lịch sử quét)
    HISTORY: {
        SCAN_BASE: "/api/scan/history",
        CHAT_BASE: "/api/scan/chat/history",
        SESSION: (id) => `/api/scan/chat/sessions/${id}`,
        // FIX: Thêm endpoint polling status tin nhắn chat (RabbitMQ async)
        SESSION_STATUS: (id) => `/api/scan/chat/sessions/${id}/status`,
    },
    // Weather
    WEATHER: {
        GET_WEATHER: "/api/weather",
    },
    // ── ADMIN ────────────────────────────────────────────────────────────────────
    ADMIN: {
        DASHBOARD: "/api/admin/dashboard",
        // Quản lý user
        USERS: "/api/admin/users",
        USER_PLAN: (userId) => `/api/admin/users/${userId}/plan`,
        // Báo cáo
        REPORTS: {
            USERS: "/api/admin/reports/users",
            REVENUE: "/api/admin/reports/revenue",
            COMPARE: "/api/admin/reports/compare",
            // Time-series cho biểu đồ dashboard (Reports.tsx)
            REVENUE_SERIES: "/api/admin/reports/revenue-series",
            USAGE_SERIES: "/api/admin/reports/usage-series",
        },
        // Xuất file CSV
        EXPORT: {
            REVENUE: "/api/admin/export/revenue",
            USERS: "/api/admin/export/users",
        },
        // Feedback
        FEEDBACK: {
            BASE: "/api/feedback", // POST (user gửi)
            LIST: "/api/admin/feedbacks", // GET (admin xem)
            REPLY: (feedbackId) => `/api/admin/feedbacks/${feedbackId}/reply`, // POST (admin reply)
        },
    },
    // ── UPLOAD (ẢNH CHUNG) ───────────────────────────────────────────────────────
    UPLOAD: {
        IMAGE: "/api/upload/image", // POST multipart field 'image' → { url }
    },
    // ── MARKETPLACE (SẢN PHẨM & GIAN HÀNG) ──────────────────────────────────────
    PRODUCTS: {
        BASE: "/api/products", // Lấy danh sách & Tạo mới
        BY_ID: (id) => `/api/products/${id}`, // Xem chi tiết, Cập nhật, Xóa
        APPROVE: (id) => `/api/products/${id}/approve`, // (Tùy chọn cho Admin)
    },
    // ── ORDERS (ĐƠN HÀNG) ────────────────────────────────────────────────────────
    ORDERS: {
        BASE: "/api/orders", // Khách bấm đặt hàng
        MY_ORDERS: "/api/orders/my-orders", // Khách xem đơn đã mua
        SHOP_ORDERS: "/api/orders/shop-orders", // Chủ shop xem đơn khách đặt
        STATUS: (id) => `/api/orders/${id}/status`, // Cập nhật trạng thái đơn
    },
};
