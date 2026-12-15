"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOCALE_STORAGE_KEY = exports.en = exports.vi = exports.dictionaries = void 0;
/**
 * Lõi đa ngôn ngữ dùng chung cho frontend/web và frontend/mobile.
 *
 * Ở đây chỉ có dữ liệu + hàm thuần. Phần React Context nằm trong từng app
 * (frontend/web/src/context/I18nContext.tsx, frontend/mobile/context/I18nContext.tsx)
 * vì mỗi nền tảng lưu lựa chọn ngôn ngữ ở một nơi khác nhau.
 */
__exportStar(require("./types"), exports);
__exportStar(require("./translate"), exports);
var locales_1 = require("./locales");
Object.defineProperty(exports, "dictionaries", { enumerable: true, get: function () { return locales_1.dictionaries; } });
Object.defineProperty(exports, "vi", { enumerable: true, get: function () { return locales_1.vi; } });
Object.defineProperty(exports, "en", { enumerable: true, get: function () { return locales_1.en; } });
/** Khóa lưu lựa chọn ngôn ngữ — dùng chung để web và mobile không lệch nhau. */
exports.LOCALE_STORAGE_KEY = "agri-scan-locale";
