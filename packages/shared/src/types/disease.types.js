"use strict";
/**
 * Disease Types - Dùng chung cho Web và Mobile
 * Khớp với Collection: diseases trong MongoDB
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiseaseType = void 0;
var DiseaseType;
(function (DiseaseType) {
    DiseaseType["FUNGUS"] = "FUNGUS";
    DiseaseType["BACTERIA"] = "BACTERIA";
    DiseaseType["VIRUS"] = "VIRUS";
    DiseaseType["PEST"] = "PEST";
    DiseaseType["NUTRIENT"] = "NUTRIENT";
})(DiseaseType || (exports.DiseaseType = DiseaseType = {}));
