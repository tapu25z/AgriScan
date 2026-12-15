"use strict";
/**
 * Hàm tra cứu bản dịch — TypeScript thuần, không phụ thuộc framework.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.translate = translate;
exports.createTranslator = createTranslator;
const types_1 = require("./types");
const locales_1 = require("./locales");
/**
 * Đi theo đường dẫn dạng "shop.cart.empty" trong cây từ điển.
 * Trả về undefined nếu không tới được một chuỗi.
 */
function lookup(tree, path) {
    const segments = path.split(".");
    let current = tree;
    for (const segment of segments) {
        if (typeof current !== "object" || current === null)
            return undefined;
        current = current[segment];
    }
    return typeof current === "string" ? current : undefined;
}
/**
 * Thay {name} bằng params.name. Biến không được truyền thì giữ nguyên
 * dấu ngoặc để lỗi lộ ra trên UI thay vì âm thầm biến mất.
 */
function interpolate(template, params) {
    if (!params)
        return template;
    return template.replace(/\{(\w+)\}/g, (match, key) => {
        const value = params[key];
        return value === undefined ? match : String(value);
    });
}
/**
 * Dịch một key sang ngôn ngữ chỉ định.
 *
 * Thứ tự fallback: ngôn ngữ yêu cầu → tiếng Việt → chính chuỗi key.
 * Trả về key giúp phát hiện thiếu bản dịch ngay khi nhìn màn hình.
 */
function translate(locale, key, params) {
    const primary = lookup(locales_1.dictionaries[locale], key);
    if (primary !== undefined)
        return interpolate(primary, params);
    const fallback = lookup(locales_1.dictionaries[types_1.DEFAULT_LOCALE], key);
    if (fallback !== undefined)
        return interpolate(fallback, params);
    return key;
}
/** Tạo sẵn một hàm t() đã gắn locale — dùng trong React Context của từng app. */
function createTranslator(locale) {
    return (key, params) => translate(locale, key, params);
}
