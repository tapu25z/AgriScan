"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setPasswordSchema = exports.resetPasswordSchema = exports.forgotPasswordSchema = exports.otpSchema = exports.registerSchema = exports.loginSchema = void 0;
const zod_1 = require("zod");
/**
 * Các `message` dưới đây là KEY i18n, không phải chuỗi hiển thị.
 * Component render bằng t(errors.field.message).
 *
 * translate() trả nguyên văn khi không tìm thấy key, nên thông báo lỗi do
 * backend trả về (một câu tiếng Việt/tiếng Anh hoàn chỉnh) vẫn hiển thị đúng
 * dù đi qua cùng một hàm t().
 */
const V = 'auth.validation';
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string()
        .min(1, { message: `${V}.emailRequired` })
        .email({ message: `${V}.emailInvalid` }),
    password: zod_1.z.string()
        .min(6, { message: `${V}.passwordMin6` }),
});
exports.registerSchema = zod_1.z.object({
    fullName: zod_1.z.string()
        .min(2, { message: `${V}.fullNameMin` })
        .max(50, { message: `${V}.fullNameMax` })
        .refine(val => /^[\p{L}\p{M}\s]+$/u.test(val.normalize('NFC').trim()), {
        message: `${V}.fullNameLetters`
    }),
    email: zod_1.z.string()
        .min(1, { message: `${V}.emailRequired` })
        .email({ message: `${V}.emailInvalid` }),
    password: zod_1.z.string()
        .min(8, { message: `${V}.passwordMin8` })
        .regex(/[A-Z]/, { message: `${V}.passwordUpperCase` })
        .regex(/[a-z]/, { message: `${V}.passwordLowerCase` })
        .regex(/[0-9]/, { message: `${V}.passwordNumber` })
        .regex(/[^A-Za-z0-9]/, { message: `${V}.passwordSpecialChar` }),
    confirmPassword: zod_1.z.string(),
    terms: zod_1.z.boolean().refine(val => val === true, { message: `${V}.termsRequired` })
}).refine((data) => data.password === data.confirmPassword, {
    message: `${V}.passwordMismatch`,
    path: ["confirmPassword"],
});
// Schema cho OTP 6 chữ số khi khôi phục mật khẩu
exports.otpSchema = zod_1.z.object({
    otp: zod_1.z.string()
        .length(6, { message: `${V}.otpLength` })
        .regex(/^\d{6}$/, { message: `${V}.otpDigits` }),
});
exports.forgotPasswordSchema = zod_1.z.object({
    email: zod_1.z.string()
        .min(1, { message: `${V}.emailRequired` })
        .email({ message: `${V}.emailInvalid` })
});
exports.resetPasswordSchema = zod_1.z.object({
    token: zod_1.z.string().min(1, { message: `${V}.tokenInvalid` }),
    password: zod_1.z.string()
        .min(8, { message: `${V}.passwordMin8` })
        .regex(/[A-Z]/, { message: `${V}.passwordUpperCase` })
        .regex(/[a-z]/, { message: `${V}.passwordLowerCase` })
        .regex(/[0-9]/, { message: `${V}.passwordNumber` })
        .regex(/[^A-Za-z0-9]/, { message: `${V}.passwordSpecialChar` }),
    confirmPassword: zod_1.z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: `${V}.passwordMismatch`,
    path: ["confirmPassword"],
});
exports.setPasswordSchema = zod_1.z.object({
    newPassword: zod_1.z.string()
        .min(8, { message: `${V}.passwordMin8` })
        .regex(/[A-Z]/, { message: `${V}.passwordUpperCase` })
        .regex(/[a-z]/, { message: `${V}.passwordLowerCase` })
        .regex(/[0-9]/, { message: `${V}.passwordNumber` })
        .regex(/[^A-Za-z0-9]/, { message: `${V}.passwordSpecialChar` }),
    confirmPassword: zod_1.z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: `${V}.passwordMismatch`,
    path: ["confirmPassword"],
});
