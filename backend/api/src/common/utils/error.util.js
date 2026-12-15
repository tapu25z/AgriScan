"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getErrorMessage = getErrorMessage;
exports.getErrorStack = getErrorStack;
/**
 * Trích message an toàn từ một giá trị lỗi `unknown` (chuẩn cho `catch (e)`).
 * Tránh truy cập `.message` trên `any` (no-unsafe-member-access).
 */
function getErrorMessage(err) {
    if (err instanceof Error)
        return err.message;
    if (typeof err === 'string')
        return err;
    try {
        return JSON.stringify(err);
    }
    catch {
        return String(err);
    }
}
/** Lấy stack nếu là Error, ngược lại trả undefined. */
function getErrorStack(err) {
    return err instanceof Error ? err.stack : undefined;
}
