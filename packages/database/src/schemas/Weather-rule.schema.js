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
exports.WeatherRuleSchema = exports.WeatherRule = exports.WeatherConditionsSchema = exports.WeatherConditions = void 0;
const mongoose_1 = require("@nestjs/mongoose");
// =============================================
// SUB-SCHEMA: Điều kiện kích hoạt luật
// Tất cả các field đều optional - chỉ field nào
// có giá trị mới được đưa vào so sánh (AND logic)
// =============================================
let WeatherConditions = class WeatherConditions {
};
exports.WeatherConditions = WeatherConditions;
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: false }),
    __metadata("design:type", Number)
], WeatherConditions.prototype, "minTemp", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: false }),
    __metadata("design:type", Number)
], WeatherConditions.prototype, "maxTemp", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: false }),
    __metadata("design:type", Number)
], WeatherConditions.prototype, "minHumidity", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: false }),
    __metadata("design:type", Number)
], WeatherConditions.prototype, "maxHumidity", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: false }),
    __metadata("design:type", Number)
], WeatherConditions.prototype, "minPop", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: false }),
    __metadata("design:type", Number)
], WeatherConditions.prototype, "maxWindSpeed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: false }),
    __metadata("design:type", Number)
], WeatherConditions.prototype, "minWindSpeed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: false }),
    __metadata("design:type", String)
], WeatherConditions.prototype, "weatherMain", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: false }),
    __metadata("design:type", Number)
], WeatherConditions.prototype, "minUvi", void 0);
exports.WeatherConditions = WeatherConditions = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], WeatherConditions);
exports.WeatherConditionsSchema = mongoose_1.SchemaFactory.createForClass(WeatherConditions);
// =============================================
// MAIN SCHEMA: WeatherRule
// Mỗi document là một "luật" trong hệ chuyên gia
// =============================================
let WeatherRule = class WeatherRule {
};
exports.WeatherRule = WeatherRule;
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: ['ALL', 'FRUIT', 'FLOWER', 'VEGETABLE'],
        default: 'ALL',
        required: true,
    }),
    __metadata("design:type", String)
], WeatherRule.prototype, "targetCategory", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: ['WARNING', 'INFO', 'RECOMMEND'],
        required: true,
    }),
    __metadata("design:type", String)
], WeatherRule.prototype, "adviceType", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], WeatherRule.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], WeatherRule.prototype, "message", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: ['current', 'hourly', 'daily'],
        default: 'current',
        required: true,
    }),
    __metadata("design:type", String)
], WeatherRule.prototype, "dataSource", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: exports.WeatherConditionsSchema, required: true }),
    __metadata("design:type", WeatherConditions)
], WeatherRule.prototype, "conditions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], WeatherRule.prototype, "priority", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true }),
    __metadata("design:type", Boolean)
], WeatherRule.prototype, "isActive", void 0);
exports.WeatherRule = WeatherRule = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'weather_rules' })
], WeatherRule);
exports.WeatherRuleSchema = mongoose_1.SchemaFactory.createForClass(WeatherRule);
// Index để tối ưu query lọc theo category và trạng thái
exports.WeatherRuleSchema.index({ targetCategory: 1, isActive: 1 });
exports.WeatherRuleSchema.index({ priority: -1 });
