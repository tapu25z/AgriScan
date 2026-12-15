"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderSchema = exports.Order = exports.OrderDetailSchema = exports.OrderDetail = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
// ==========================================
// SUB-SCHEMA: CHI TIẾT ĐƠN HÀNG (ORDER DETAIL)
// Nằm bên trong Order để tăng tốc độ truy vấn
// ==========================================
let OrderDetail = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ _id: false })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _productId_decorators;
    let _productId_initializers = [];
    let _productId_extraInitializers = [];
    let _quantity_decorators;
    let _quantity_initializers = [];
    let _quantity_extraInitializers = [];
    let _priceAtPurchase_decorators;
    let _priceAtPurchase_initializers = [];
    let _priceAtPurchase_extraInitializers = [];
    var OrderDetail = _classThis = class {
        constructor() {
            this.productId = __runInitializers(this, _productId_initializers, void 0);
            this.quantity = (__runInitializers(this, _productId_extraInitializers), __runInitializers(this, _quantity_initializers, void 0));
            // CỰC KỲ QUAN TRỌNG: Lưu lại giá tiền tại thời điểm mua.
            // Tránh trường hợp hôm sau người bán tăng giá làm sai lệch lịch sử đơn hàng cũ.
            this.priceAtPurchase = (__runInitializers(this, _quantity_extraInitializers), __runInitializers(this, _priceAtPurchase_initializers, void 0));
            __runInitializers(this, _priceAtPurchase_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "OrderDetail");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _productId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "Product", required: true })];
        _quantity_decorators = [(0, mongoose_1.Prop)({ required: true, min: 1 })];
        _priceAtPurchase_decorators = [(0, mongoose_1.Prop)({ required: true, min: 0 })];
        __esDecorate(null, null, _productId_decorators, { kind: "field", name: "productId", static: false, private: false, access: { has: obj => "productId" in obj, get: obj => obj.productId, set: (obj, value) => { obj.productId = value; } }, metadata: _metadata }, _productId_initializers, _productId_extraInitializers);
        __esDecorate(null, null, _quantity_decorators, { kind: "field", name: "quantity", static: false, private: false, access: { has: obj => "quantity" in obj, get: obj => obj.quantity, set: (obj, value) => { obj.quantity = value; } }, metadata: _metadata }, _quantity_initializers, _quantity_extraInitializers);
        __esDecorate(null, null, _priceAtPurchase_decorators, { kind: "field", name: "priceAtPurchase", static: false, private: false, access: { has: obj => "priceAtPurchase" in obj, get: obj => obj.priceAtPurchase, set: (obj, value) => { obj.priceAtPurchase = value; } }, metadata: _metadata }, _priceAtPurchase_initializers, _priceAtPurchase_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        OrderDetail = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return OrderDetail = _classThis;
})();
exports.OrderDetail = OrderDetail;
exports.OrderDetailSchema = mongoose_1.SchemaFactory.createForClass(OrderDetail);
// ==========================================
// MAIN SCHEMA: ĐƠN HÀNG (ORDER)
// ==========================================
let Order = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true, collection: "orders" })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _buyerId_decorators;
    let _buyerId_initializers = [];
    let _buyerId_extraInitializers = [];
    let _sellerId_decorators;
    let _sellerId_initializers = [];
    let _sellerId_extraInitializers = [];
    let _items_decorators;
    let _items_initializers = [];
    let _items_extraInitializers = [];
    let _totalAmount_decorators;
    let _totalAmount_initializers = [];
    let _totalAmount_extraInitializers = [];
    let _shippingAddress_decorators;
    let _shippingAddress_initializers = [];
    let _shippingAddress_extraInitializers = [];
    let _phoneNumber_decorators;
    let _phoneNumber_initializers = [];
    let _phoneNumber_extraInitializers = [];
    let _orderStatus_decorators;
    let _orderStatus_initializers = [];
    let _orderStatus_extraInitializers = [];
    let _paymentMethod_decorators;
    let _paymentMethod_initializers = [];
    let _paymentMethod_extraInitializers = [];
    let _paymentStatus_decorators;
    let _paymentStatus_initializers = [];
    let _paymentStatus_extraInitializers = [];
    let _cancelReason_decorators;
    let _cancelReason_initializers = [];
    let _cancelReason_extraInitializers = [];
    var Order = _classThis = class {
        constructor() {
            // 1. Người mua
            this.buyerId = __runInitializers(this, _buyerId_initializers, void 0);
            // 2. Người bán (Mỗi đơn hàng thuộc về 1 shop. Nếu khách mua từ 2 shop, ta tách thành 2 đơn)
            this.sellerId = (__runInitializers(this, _buyerId_extraInitializers), __runInitializers(this, _sellerId_initializers, void 0));
            // 3. Danh sách các món hàng (Order Details)
            this.items = (__runInitializers(this, _sellerId_extraInitializers), __runInitializers(this, _items_initializers, void 0));
            // 4. Tổng tiền đơn hàng
            this.totalAmount = (__runInitializers(this, _items_extraInitializers), __runInitializers(this, _totalAmount_initializers, void 0));
            // 5. Thông tin giao hàng
            this.shippingAddress = (__runInitializers(this, _totalAmount_extraInitializers), __runInitializers(this, _shippingAddress_initializers, void 0));
            this.phoneNumber = (__runInitializers(this, _shippingAddress_extraInitializers), __runInitializers(this, _phoneNumber_initializers, void 0));
            // 6. Trạng thái Đơn hàng
            this.orderStatus = (__runInitializers(this, _phoneNumber_extraInitializers), __runInitializers(this, _orderStatus_initializers, void 0));
            // 7. Thông tin Thanh toán
            this.paymentMethod = (__runInitializers(this, _orderStatus_extraInitializers), __runInitializers(this, _paymentMethod_initializers, void 0));
            this.paymentStatus = (__runInitializers(this, _paymentMethod_extraInitializers), __runInitializers(this, _paymentStatus_initializers, void 0));
            // 8. Lý do hủy đơn (Nếu có)
            this.cancelReason = (__runInitializers(this, _paymentStatus_extraInitializers), __runInitializers(this, _cancelReason_initializers, void 0));
            __runInitializers(this, _cancelReason_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "Order");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _buyerId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "User", required: true, index: true })];
        _sellerId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: "User", required: true, index: true })];
        _items_decorators = [(0, mongoose_1.Prop)({ type: [exports.OrderDetailSchema], required: true })];
        _totalAmount_decorators = [(0, mongoose_1.Prop)({ required: true, min: 0 })];
        _shippingAddress_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _phoneNumber_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _orderStatus_decorators = [(0, mongoose_1.Prop)({
                enum: ["PENDING", "CONFIRMED", "SHIPPING", "DELIVERED", "CANCELLED"],
                default: "PENDING",
            })];
        _paymentMethod_decorators = [(0, mongoose_1.Prop)({
                enum: ["COD", "VNPAY", "MOMO", "BANK_TRANSFER"],
                default: "COD",
            })];
        _paymentStatus_decorators = [(0, mongoose_1.Prop)({
                enum: ["UNPAID", "PAID", "REFUNDED"],
                default: "UNPAID",
            })];
        _cancelReason_decorators = [(0, mongoose_1.Prop)({ type: String, default: null })];
        __esDecorate(null, null, _buyerId_decorators, { kind: "field", name: "buyerId", static: false, private: false, access: { has: obj => "buyerId" in obj, get: obj => obj.buyerId, set: (obj, value) => { obj.buyerId = value; } }, metadata: _metadata }, _buyerId_initializers, _buyerId_extraInitializers);
        __esDecorate(null, null, _sellerId_decorators, { kind: "field", name: "sellerId", static: false, private: false, access: { has: obj => "sellerId" in obj, get: obj => obj.sellerId, set: (obj, value) => { obj.sellerId = value; } }, metadata: _metadata }, _sellerId_initializers, _sellerId_extraInitializers);
        __esDecorate(null, null, _items_decorators, { kind: "field", name: "items", static: false, private: false, access: { has: obj => "items" in obj, get: obj => obj.items, set: (obj, value) => { obj.items = value; } }, metadata: _metadata }, _items_initializers, _items_extraInitializers);
        __esDecorate(null, null, _totalAmount_decorators, { kind: "field", name: "totalAmount", static: false, private: false, access: { has: obj => "totalAmount" in obj, get: obj => obj.totalAmount, set: (obj, value) => { obj.totalAmount = value; } }, metadata: _metadata }, _totalAmount_initializers, _totalAmount_extraInitializers);
        __esDecorate(null, null, _shippingAddress_decorators, { kind: "field", name: "shippingAddress", static: false, private: false, access: { has: obj => "shippingAddress" in obj, get: obj => obj.shippingAddress, set: (obj, value) => { obj.shippingAddress = value; } }, metadata: _metadata }, _shippingAddress_initializers, _shippingAddress_extraInitializers);
        __esDecorate(null, null, _phoneNumber_decorators, { kind: "field", name: "phoneNumber", static: false, private: false, access: { has: obj => "phoneNumber" in obj, get: obj => obj.phoneNumber, set: (obj, value) => { obj.phoneNumber = value; } }, metadata: _metadata }, _phoneNumber_initializers, _phoneNumber_extraInitializers);
        __esDecorate(null, null, _orderStatus_decorators, { kind: "field", name: "orderStatus", static: false, private: false, access: { has: obj => "orderStatus" in obj, get: obj => obj.orderStatus, set: (obj, value) => { obj.orderStatus = value; } }, metadata: _metadata }, _orderStatus_initializers, _orderStatus_extraInitializers);
        __esDecorate(null, null, _paymentMethod_decorators, { kind: "field", name: "paymentMethod", static: false, private: false, access: { has: obj => "paymentMethod" in obj, get: obj => obj.paymentMethod, set: (obj, value) => { obj.paymentMethod = value; } }, metadata: _metadata }, _paymentMethod_initializers, _paymentMethod_extraInitializers);
        __esDecorate(null, null, _paymentStatus_decorators, { kind: "field", name: "paymentStatus", static: false, private: false, access: { has: obj => "paymentStatus" in obj, get: obj => obj.paymentStatus, set: (obj, value) => { obj.paymentStatus = value; } }, metadata: _metadata }, _paymentStatus_initializers, _paymentStatus_extraInitializers);
        __esDecorate(null, null, _cancelReason_decorators, { kind: "field", name: "cancelReason", static: false, private: false, access: { has: obj => "cancelReason" in obj, get: obj => obj.cancelReason, set: (obj, value) => { obj.cancelReason = value; } }, metadata: _metadata }, _cancelReason_initializers, _cancelReason_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Order = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Order = _classThis;
})();
exports.Order = Order;
exports.OrderSchema = mongoose_1.SchemaFactory.createForClass(Order);
// 🚀 Tối ưu truy vấn (Indexes)
exports.OrderSchema.index({ buyerId: 1, createdAt: -1 }); // Tối ưu: Lịch sử mua hàng của tôi
exports.OrderSchema.index({ sellerId: 1, createdAt: -1 }); // Tối ưu: Danh sách đơn khách đặt của Shop
exports.OrderSchema.index({ orderStatus: 1 }); // Tối ưu: Lọc đơn chờ xác nhận
