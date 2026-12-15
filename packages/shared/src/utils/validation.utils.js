"use strict";
/**
 * Validation Utilities - Dùng chung cho Web và Mobile
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidVietnamPhone = exports.isValidImageFile = exports.getPasswordStrength = exports.isStrongPassword = exports.isValidEmail = void 0;
const app_constants_1 = require("../constants/app.constants");
/**
 * Validate email format
 */
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
exports.isValidEmail = isValidEmail;
/**
 * Validate password strength
 * Yêu cầu: Ít nhất 8 ký tự, có chữ hoa, chữ thường và số
 */
const isStrongPassword = (password) => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return minLength && hasUpperCase && hasLowerCase && hasNumber;
};
exports.isStrongPassword = isStrongPassword;
/**
 * Get password strength level
 */
const getPasswordStrength = (password) => {
    if (password.length < 6)
        return 'weak';
    let score = 0;
    if (password.length >= 8)
        score++;
    if (password.length >= 12)
        score++;
    if (/[A-Z]/.test(password))
        score++;
    if (/[a-z]/.test(password))
        score++;
    if (/[0-9]/.test(password))
        score++;
    if (/[^A-Za-z0-9]/.test(password))
        score++;
    if (score >= 5)
        return 'strong';
    if (score >= 3)
        return 'medium';
    return 'weak';
};
exports.getPasswordStrength = getPasswordStrength;
/**
 * Validate image file
 */
const isValidImageFile = (file) => {
    if (!file) {
        return { valid: false, error: 'Vui lòng chọn file ảnh' };
    }
    if (file.size > app_constants_1.MAX_IMAGE_SIZE) {
        return { valid: false, error: `Kích thước file vượt quá ${app_constants_1.MAX_IMAGE_SIZE / 1024 / 1024}MB` };
    }
    // Bỏ qua kiểm tra MIME type trên React Native (type có thể rỗng hoặc không chuẩn)
    const mimeType = file.type;
    if (mimeType && !app_constants_1.ALLOWED_IMAGE_TYPES.includes(mimeType)) {
        return { valid: false, error: 'Chỉ chấp nhận file ảnh JPG, PNG hoặc WebP' };
    }
    return { valid: true };
};
exports.isValidImageFile = isValidImageFile;
/**
 * Validate Vietnamese phone number
 */
const isValidVietnamPhone = (phone) => {
    const phoneRegex = /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
};
exports.isValidVietnamPhone = isValidVietnamPhone;
