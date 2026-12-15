"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompareMonthDto = exports.SeriesQueryDto = exports.GetReportDto = exports.GroupBy = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
var GroupBy;
(function (GroupBy) {
    GroupBy["DAY"] = "day";
    GroupBy["MONTH"] = "month";
})(GroupBy || (exports.GroupBy = GroupBy = {}));
class GetReportDto {
    from; // ISO string: '2026-01-01'
    to; // ISO string: '2026-03-31'
    groupBy = GroupBy.DAY;
}
exports.GetReportDto = GetReportDto;
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], GetReportDto.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], GetReportDto.prototype, "to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(GroupBy),
    __metadata("design:type", String)
], GetReportDto.prototype, "groupBy", void 0);
/**
 * Query cho biểu đồ time-series N ngày gần nhất (Reports.tsx).
 * VD: ?days=7 → 7 ngày gần nhất tính đến hôm nay.
 */
class SeriesQueryDto {
    days = 7;
}
exports.SeriesQueryDto = SeriesQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(365),
    __metadata("design:type", Number)
], SeriesQueryDto.prototype, "days", void 0);
class CompareMonthDto {
    month1; // '2026-01-01' → lấy tháng 1
    month2; // '2026-02-01' → lấy tháng 2
}
exports.CompareMonthDto = CompareMonthDto;
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CompareMonthDto.prototype, "month1", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CompareMonthDto.prototype, "month2", void 0);
