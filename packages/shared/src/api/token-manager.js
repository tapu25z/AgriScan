"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTokenStorage = exports.setTokenStorage = void 0;
let tokenStorage = null;
const setTokenStorage = (storage) => {
    tokenStorage = storage;
};
exports.setTokenStorage = setTokenStorage;
const getTokenStorage = () => {
    if (!tokenStorage) {
        // BUG FIX: warn rõ hơn để dev dễ trace nguyên nhân
        console.warn('[Agri-Scan] ⚠️ TokenStorage chưa được cấu hình!\n' +
            'Hãy gọi setTokenStorage() ở file khởi tạo App:\n' +
            '  - Web: trong AuthProvider (useAuth.tsx)\n' +
            '  - Mobile: trước khi render App root (App.tsx hoặc màn login đầu tiên)');
    }
    return tokenStorage;
};
exports.getTokenStorage = getTokenStorage;
