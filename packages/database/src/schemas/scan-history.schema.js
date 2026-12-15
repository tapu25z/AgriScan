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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScanHistorySchema = exports.ScanHistory = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = __importDefault(require("mongoose"));
const user_schema_js_1 = require("./user.schema.js");
const disease_schema_js_1 = require("./disease.schema.js");
let AIPrediction = class AIPrediction {
};
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.default.Schema.Types.ObjectId, ref: 'Disease' }),
    __metadata("design:type", typeof (_a = typeof disease_schema_js_1.Disease !== "undefined" && disease_schema_js_1.Disease) === "function" ? _a : Object)
], AIPrediction.prototype, "diseaseId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], AIPrediction.prototype, "confidence", void 0);
AIPrediction = __decorate([
    (0, mongoose_1.Schema)()
], AIPrediction);
let ScanHistory = class ScanHistory {
};
exports.ScanHistory = ScanHistory;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.default.Schema.Types.ObjectId, ref: 'User', required: true }),
    __metadata("design:type", typeof (_b = typeof user_schema_js_1.User !== "undefined" && user_schema_js_1.User) === "function" ? _b : Object)
], ScanHistory.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], ScanHistory.prototype, "imageUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)([AIPrediction]),
    __metadata("design:type", Array)
], ScanHistory.prototype, "aiPredictions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: null }),
    __metadata("design:type", Boolean)
], ScanHistory.prototype, "isAccurate", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'],
        default: 'PENDING', // FIX: Phải là PENDING, Consumer sẽ cập nhật thành COMPLETED sau khi xử lý xong
    }),
    __metadata("design:type", String)
], ScanHistory.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", String)
], ScanHistory.prototype, "errorMessage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => new Date() }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ScanHistory.prototype, "scannedAt", void 0);
exports.ScanHistory = ScanHistory = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], ScanHistory);
exports.ScanHistorySchema = mongoose_1.SchemaFactory.createForClass(ScanHistory);
