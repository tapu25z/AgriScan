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
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderSchema = exports.Order = exports.OrderDetailSchema = exports.OrderDetail = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
// ==========================================
// SUB-SCHEMA: CHI TIẾT ĐƠN HÀNG (ORDER DETAIL)
// Nằm bên trong Order để tăng tốc độ truy vấn
// ==========================================
let OrderDetail = class OrderDetail {
};
exports.OrderDetail = OrderDetail;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "Product", required: true }),
    __metadata("design:type", Object)
], OrderDetail.prototype, "productId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 1 }),
    __metadata("design:type", Number)
], OrderDetail.prototype, "quantity", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], OrderDetail.prototype, "priceAtPurchase", void 0);
exports.OrderDetail = OrderDetail = __decorate([
    (0, mongoose_1.Schema)({ _id: false }) // _id: false vì nó chỉ là sub-document
], OrderDetail);
exports.OrderDetailSchema = mongoose_1.SchemaFactory.createForClass(OrderDetail);
// ==========================================
// MAIN SCHEMA: ĐƠN HÀNG (ORDER)
// ==========================================
let Order = class Order {
};
exports.Order = Order;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "User", required: true, index: true }),
    __metadata("design:type", Object)
], Order.prototype, "buyerId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "User", required: true, index: true }),
    __metadata("design:type", Object)
], Order.prototype, "sellerId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [exports.OrderDetailSchema], required: true }),
    __metadata("design:type", Array)
], Order.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], Order.prototype, "totalAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Order.prototype, "shippingAddress", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Order.prototype, "phoneNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        enum: ["PENDING", "CONFIRMED", "SHIPPING", "DELIVERED", "CANCELLED"],
        default: "PENDING",
    }),
    __metadata("design:type", String)
], Order.prototype, "orderStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        enum: ["COD", "VNPAY", "MOMO", "BANK_TRANSFER"],
        default: "COD",
    }),
    __metadata("design:type", String)
], Order.prototype, "paymentMethod", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        enum: ["UNPAID", "PAID", "REFUNDED"],
        default: "UNPAID",
    }),
    __metadata("design:type", String)
], Order.prototype, "paymentStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", String)
], Order.prototype, "cancelReason", void 0);
exports.Order = Order = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: "orders" })
], Order);
exports.OrderSchema = mongoose_1.SchemaFactory.createForClass(Order);
// 🚀 Tối ưu truy vấn (Indexes)
exports.OrderSchema.index({ buyerId: 1, createdAt: -1 }); // Tối ưu: Lịch sử mua hàng của tôi
exports.OrderSchema.index({ sellerId: 1, createdAt: -1 }); // Tối ưu: Danh sách đơn khách đặt của Shop
exports.OrderSchema.index({ orderStatus: 1 }); // Tối ưu: Lọc đơn chờ xác nhận
