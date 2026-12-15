"use strict";
/**
 * Kiểu dữ liệu nền cho hệ thống đa ngôn ngữ.
 *
 * Cố ý KHÔNG import React ở bất kỳ đâu trong thư mục i18n này:
 * packages/shared không bật "jsx" trong tsconfig, và backend cũng import
 * @agri-scan/shared — kéo React vào đây sẽ làm bẩn cây phụ thuộc của backend.
 * Phần React Context nằm ở từng app (frontend/web, frontend/mobile).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOCALE_NAMES = exports.LOCALE_LABELS = exports.DEFAULT_LOCALE = exports.LOCALES = void 0;
exports.isLocale = isLocale;
/** Các ngôn ngữ được hỗ trợ. Thêm ngôn ngữ mới = thêm vào đây + một thư mục locales/<mã>. */
exports.LOCALES = ["vi", "en"];
/** Ngôn ngữ mặc định khi chưa có lựa chọn nào được lưu. */
exports.DEFAULT_LOCALE = "vi";
/** Nhãn hiển thị trên nút chuyển ngôn ngữ. */
exports.LOCALE_LABELS = {
    vi: "VI",
    en: "EN",
};
/** Tên đầy đủ của ngôn ngữ, dùng ở màn hình cài đặt. */
exports.LOCALE_NAMES = {
    vi: "Tiếng Việt",
    en: "English",
};
/**
 * Kiểm tra một giá trị có phải mã ngôn ngữ hợp lệ không.
 * Dùng khi đọc từ localStorage/AsyncStorage — dữ liệu ở đó không đáng tin.
 */
function isLocale(value) {
    return typeof value === "string" && exports.LOCALES.includes(value);
}
