"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dictionaries = exports.en = exports.vi = void 0;
const vi_1 = require("./vi");
const en_1 = require("./en");
var vi_2 = require("./vi");
Object.defineProperty(exports, "vi", { enumerable: true, get: function () { return vi_2.vi; } });
var en_2 = require("./en");
Object.defineProperty(exports, "en", { enumerable: true, get: function () { return en_2.en; } });
/**
 * Bảng tra từ điển theo mã ngôn ngữ.
 *
 * Ép về TranslationTree vì translate() đi theo đường dẫn chuỗi động, không
 * dùng được kiểu tĩnh của từ điển.
 */
exports.dictionaries = {
    vi: vi_1.vi,
    en: en_1.en,
};
