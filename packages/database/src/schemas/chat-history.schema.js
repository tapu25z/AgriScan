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
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatHistorySchema = exports.ChatHistory = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema");
let ChatHistory = class ChatHistory {
};
exports.ChatHistory = ChatHistory;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, required: true, index: true }),
    __metadata("design:type", Object)
], ChatHistory.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: 'Cuộc hội thoại mới' }),
    __metadata("design:type", String)
], ChatHistory.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [
            {
                role: { type: String, enum: ['user', 'ai'], required: true },
                content: { type: String, required: true },
                timestamp: { type: Date, default: Date.now },
                status: {
                    type: String,
                    enum: ['PENDING', 'COMPLETED', 'FAILED'],
                    default: 'COMPLETED',
                },
            }
        ],
        default: []
    }),
    __metadata("design:type", Array)
], ChatHistory.prototype, "messages", void 0);
exports.ChatHistory = ChatHistory = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: true,
        collection: 'chat_histories'
    })
], ChatHistory);
exports.ChatHistorySchema = mongoose_1.SchemaFactory.createForClass(ChatHistory);
// Index kết hợp: tối ưu truy vấn lấy tất cả sessions của 1 user
exports.ChatHistorySchema.index({ userId: 1, createdAt: -1 });
