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
exports.ProductSchema = exports.Product = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema"); // Import schema User để liên kết
let Product = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true, collection: "products" })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _sellerId_decorators;
    let _sellerId_initializers = [];
    let _sellerId_extraInitializers = [];
    let _name_decorators;
    let _name_initializers = [];
    let _name_extraInitializers = [];
    let _description_decorators;
    let _description_initializers = [];
    let _description_extraInitializers = [];
    let _price_decorators;
    let _price_initializers = [];
    let _price_extraInitializers = [];
    let _originalPrice_decorators;
    let _originalPrice_initializers = [];
    let _originalPrice_extraInitializers = [];
    let _category_decorators;
    let _category_initializers = [];
    let _category_extraInitializers = [];
    let _images_decorators;
    let _images_initializers = [];
    let _images_extraInitializers = [];
    let _stock_decorators;
    let _stock_initializers = [];
    let _stock_extraInitializers = [];
    let _sold_decorators;
    let _sold_initializers = [];
    let _sold_extraInitializers = [];
    let _rating_decorators;
    let _rating_initializers = [];
    let _rating_extraInitializers = [];
    let _brand_decorators;
    let _brand_initializers = [];
    let _brand_extraInitializers = [];
    let _usageInstructions_decorators;
    let _usageInstructions_initializers = [];
    let _usageInstructions_extraInitializers = [];
    let _status_decorators;
    let _status_initializers = [];
    let _status_extraInitializers = [];
    let _isActive_decorators;
    let _isActive_initializers = [];
    let _isActive_extraInitializers = [];
    var Product = _classThis = class {
        constructor() {
            // 🔥 ĐIỂM QUAN TRỌNG NHẤT: Lưu lại ai là người đăng bán món hàng này
            this.sellerId = __runInitializers(this, _sellerId_initializers, void 0);
            this.name = (__runInitializers(this, _sellerId_extraInitializers), __runInitializers(this, _name_initializers, void 0));
            this.description = (__runInitializers(this, _name_extraInitializers), __runInitializers(this, _description_initializers, void 0));
            this.price = (__runInitializers(this, _description_extraInitializers), __runInitializers(this, _price_initializers, void 0));
            this.originalPrice = (__runInitializers(this, _price_extraInitializers), __runInitializers(this, _originalPrice_initializers, void 0));
            this.category = (__runInitializers(this, _originalPrice_extraInitializers), __runInitializers(this, _category_initializers, void 0));
            this.images = (__runInitializers(this, _category_extraInitializers), __runInitializers(this, _images_initializers, void 0));
            this.stock = (__runInitializers(this, _images_extraInitializers), __runInitializers(this, _stock_initializers, void 0));
            this.sold = (__runInitializers(this, _stock_extraInitializers), __runInitializers(this, _sold_initializers, void 0));
            this.rating = (__runInitializers(this, _sold_extraInitializers), __runInitializers(this, _rating_initializers, void 0));
            this.brand = (__runInitializers(this, _rating_extraInitializers), __runInitializers(this, _brand_initializers, void 0));
            this.usageInstructions = (__runInitializers(this, _brand_extraInitializers), __runInitializers(this, _usageInstructions_initializers, void 0));
            // Trạng thái kiểm duyệt: Chờ duyệt, Đã duyệt (Được bán), Bị từ chối
            this.status = (__runInitializers(this, _usageInstructions_extraInitializers), __runInitializers(this, _status_initializers, void 0));
            this.isActive = (__runInitializers(this, _status_extraInitializers), __runInitializers(this, _isActive_initializers, void 0));
            __runInitializers(this, _isActive_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "Product");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _sellerId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, required: true, index: true })];
        _name_decorators = [(0, mongoose_1.Prop)({ required: true, trim: true })];
        _description_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _price_decorators = [(0, mongoose_1.Prop)({ required: true, min: 0 })];
        _originalPrice_decorators = [(0, mongoose_1.Prop)({ min: 0 })];
        _category_decorators = [(0, mongoose_1.Prop)({
                required: true,
                enum: ["FERTILIZER", "PESTICIDE", "SEED", "TOOL", "OTHER"],
                default: "OTHER",
            })];
        _images_decorators = [(0, mongoose_1.Prop)([String])];
        _stock_decorators = [(0, mongoose_1.Prop)({ default: 0, min: 0 })];
        _sold_decorators = [(0, mongoose_1.Prop)({ default: 0, min: 0 })];
        _rating_decorators = [(0, mongoose_1.Prop)({ default: 0, min: 0, max: 5 })];
        _brand_decorators = [(0, mongoose_1.Prop)({ type: String, default: null })];
        _usageInstructions_decorators = [(0, mongoose_1.Prop)({ type: String, default: null })];
        _status_decorators = [(0, mongoose_1.Prop)({ enum: ["APPROVED", "PENDING", "REJECTED"], default: "APPROVED" })];
        _isActive_decorators = [(0, mongoose_1.Prop)({ default: true })];
        __esDecorate(null, null, _sellerId_decorators, { kind: "field", name: "sellerId", static: false, private: false, access: { has: obj => "sellerId" in obj, get: obj => obj.sellerId, set: (obj, value) => { obj.sellerId = value; } }, metadata: _metadata }, _sellerId_initializers, _sellerId_extraInitializers);
        __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: obj => "name" in obj, get: obj => obj.name, set: (obj, value) => { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
        __esDecorate(null, null, _description_decorators, { kind: "field", name: "description", static: false, private: false, access: { has: obj => "description" in obj, get: obj => obj.description, set: (obj, value) => { obj.description = value; } }, metadata: _metadata }, _description_initializers, _description_extraInitializers);
        __esDecorate(null, null, _price_decorators, { kind: "field", name: "price", static: false, private: false, access: { has: obj => "price" in obj, get: obj => obj.price, set: (obj, value) => { obj.price = value; } }, metadata: _metadata }, _price_initializers, _price_extraInitializers);
        __esDecorate(null, null, _originalPrice_decorators, { kind: "field", name: "originalPrice", static: false, private: false, access: { has: obj => "originalPrice" in obj, get: obj => obj.originalPrice, set: (obj, value) => { obj.originalPrice = value; } }, metadata: _metadata }, _originalPrice_initializers, _originalPrice_extraInitializers);
        __esDecorate(null, null, _category_decorators, { kind: "field", name: "category", static: false, private: false, access: { has: obj => "category" in obj, get: obj => obj.category, set: (obj, value) => { obj.category = value; } }, metadata: _metadata }, _category_initializers, _category_extraInitializers);
        __esDecorate(null, null, _images_decorators, { kind: "field", name: "images", static: false, private: false, access: { has: obj => "images" in obj, get: obj => obj.images, set: (obj, value) => { obj.images = value; } }, metadata: _metadata }, _images_initializers, _images_extraInitializers);
        __esDecorate(null, null, _stock_decorators, { kind: "field", name: "stock", static: false, private: false, access: { has: obj => "stock" in obj, get: obj => obj.stock, set: (obj, value) => { obj.stock = value; } }, metadata: _metadata }, _stock_initializers, _stock_extraInitializers);
        __esDecorate(null, null, _sold_decorators, { kind: "field", name: "sold", static: false, private: false, access: { has: obj => "sold" in obj, get: obj => obj.sold, set: (obj, value) => { obj.sold = value; } }, metadata: _metadata }, _sold_initializers, _sold_extraInitializers);
        __esDecorate(null, null, _rating_decorators, { kind: "field", name: "rating", static: false, private: false, access: { has: obj => "rating" in obj, get: obj => obj.rating, set: (obj, value) => { obj.rating = value; } }, metadata: _metadata }, _rating_initializers, _rating_extraInitializers);
        __esDecorate(null, null, _brand_decorators, { kind: "field", name: "brand", static: false, private: false, access: { has: obj => "brand" in obj, get: obj => obj.brand, set: (obj, value) => { obj.brand = value; } }, metadata: _metadata }, _brand_initializers, _brand_extraInitializers);
        __esDecorate(null, null, _usageInstructions_decorators, { kind: "field", name: "usageInstructions", static: false, private: false, access: { has: obj => "usageInstructions" in obj, get: obj => obj.usageInstructions, set: (obj, value) => { obj.usageInstructions = value; } }, metadata: _metadata }, _usageInstructions_initializers, _usageInstructions_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status, set: (obj, value) => { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, null, _isActive_decorators, { kind: "field", name: "isActive", static: false, private: false, access: { has: obj => "isActive" in obj, get: obj => obj.isActive, set: (obj, value) => { obj.isActive = value; } }, metadata: _metadata }, _isActive_initializers, _isActive_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Product = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Product = _classThis;
})();
exports.Product = Product;
exports.ProductSchema = mongoose_1.SchemaFactory.createForClass(Product);
exports.ProductSchema.index({ sellerId: 1, createdAt: -1 }); // Tối ưu khi tìm danh sách hàng của 1 shop
exports.ProductSchema.index({ category: 1, status: 1 });
exports.ProductSchema.index({ name: "text" });
