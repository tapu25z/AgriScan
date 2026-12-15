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
exports.SubmitFeedbackDto = exports.GetUsersQueryDto = exports.UpdateUserPlanDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class UpdateUserPlanDto {
    plan;
}
exports.UpdateUserPlanDto = UpdateUserPlanDto;
__decorate([
    (0, class_validator_1.IsEnum)(['FREE', 'PREMIUM', 'VIP']),
    __metadata("design:type", String)
], UpdateUserPlanDto.prototype, "plan", void 0);
class GetUsersQueryDto {
    plan;
    role;
    search; // tìm theo email hoặc fullName
    page = 1;
    limit = 20;
}
exports.GetUsersQueryDto = GetUsersQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['FREE', 'PREMIUM', 'VIP']),
    __metadata("design:type", String)
], GetUsersQueryDto.prototype, "plan", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['FARMER', 'EXPERT', 'ADMIN']),
    __metadata("design:type", String)
], GetUsersQueryDto.prototype, "role", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetUsersQueryDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], GetUsersQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], GetUsersQueryDto.prototype, "limit", void 0);
class SubmitFeedbackDto {
    category;
    content;
}
exports.SubmitFeedbackDto = SubmitFeedbackDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsEnum)(['BUG', 'FEATURE', 'COMPLAINT', 'GENERAL']),
    __metadata("design:type", String)
], SubmitFeedbackDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(10, { message: 'Nội dung phản hồi phải có ít nhất 10 ký tự.' }),
    (0, class_validator_1.MaxLength)(1000, { message: 'Nội dung không được vượt quá 1000 ký tự.' }),
    __metadata("design:type", String)
], SubmitFeedbackDto.prototype, "content", void 0);
