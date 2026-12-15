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
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeedbackSchema = exports.Feedback = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema");
let Feedback = class Feedback {
};
exports.Feedback = Feedback;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, required: true, index: true }),
    __metadata("design:type", Object)
], Feedback.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, minlength: 10, maxlength: 1000 }),
    __metadata("design:type", String)
], Feedback.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: 'GENERAL',
        enum: ['BUG', 'FEATURE', 'COMPLAINT', 'GENERAL'],
    }),
    __metadata("design:type", String)
], Feedback.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'PENDING', enum: ['PENDING', 'REPLIED'] }),
    __metadata("design:type", String)
], Feedback.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", String)
], Feedback.prototype, "adminReply", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, default: null }),
    __metadata("design:type", Object)
], Feedback.prototype, "repliedBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: null }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], Feedback.prototype, "repliedAt", void 0);
exports.Feedback = Feedback = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'feedbacks' })
], Feedback);
exports.FeedbackSchema = mongoose_1.SchemaFactory.createForClass(Feedback);
// Index để admin lấy danh sách feedback mới nhất nhanh
exports.FeedbackSchema.index({ status: 1, createdAt: -1 });
