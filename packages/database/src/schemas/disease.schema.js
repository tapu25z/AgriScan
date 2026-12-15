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
exports.DiseaseSchema = exports.Disease = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Treatment = class Treatment {
};
__decorate([
    (0, mongoose_1.Prop)([String]),
    __metadata("design:type", Array)
], Treatment.prototype, "biological", void 0);
__decorate([
    (0, mongoose_1.Prop)([String]),
    __metadata("design:type", Array)
], Treatment.prototype, "chemical", void 0);
__decorate([
    (0, mongoose_1.Prop)([String]),
    __metadata("design:type", Array)
], Treatment.prototype, "preventive", void 0);
Treatment = __decorate([
    (0, mongoose_1.Schema)()
], Treatment);
let Disease = class Disease {
};
exports.Disease = Disease;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Disease.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", String)
], Disease.prototype, "pathogen", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", String)
], Disease.prototype, "commonName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", String)
], Disease.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['FUNGUS', 'BACTERIA', 'VIRUS', 'PEST', 'NUTRIENT', 'HEALTHY'] }),
    __metadata("design:type", String)
], Disease.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)([String]),
    __metadata("design:type", Array)
], Disease.prototype, "symptoms", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Treatment }),
    __metadata("design:type", Treatment)
], Disease.prototype, "treatments", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['APPROVED', 'PENDING', 'REJECTED'], default: 'PENDING' }),
    __metadata("design:type", String)
], Disease.prototype, "status", void 0);
exports.Disease = Disease = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Disease);
exports.DiseaseSchema = mongoose_1.SchemaFactory.createForClass(Disease);
