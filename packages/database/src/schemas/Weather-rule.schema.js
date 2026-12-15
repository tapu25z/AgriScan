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
exports.WeatherRuleSchema = exports.WeatherRule = exports.WeatherConditionsSchema = exports.WeatherConditions = void 0;
const mongoose_1 = require("@nestjs/mongoose");
// =============================================
// SUB-SCHEMA: Điều kiện kích hoạt luật
// Tất cả các field đều optional - chỉ field nào
// có giá trị mới được đưa vào so sánh (AND logic)
// =============================================
let WeatherConditions = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ _id: false })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _minTemp_decorators;
    let _minTemp_initializers = [];
    let _minTemp_extraInitializers = [];
    let _maxTemp_decorators;
    let _maxTemp_initializers = [];
    let _maxTemp_extraInitializers = [];
    let _minHumidity_decorators;
    let _minHumidity_initializers = [];
    let _minHumidity_extraInitializers = [];
    let _maxHumidity_decorators;
    let _maxHumidity_initializers = [];
    let _maxHumidity_extraInitializers = [];
    let _minPop_decorators;
    let _minPop_initializers = [];
    let _minPop_extraInitializers = [];
    let _maxWindSpeed_decorators;
    let _maxWindSpeed_initializers = [];
    let _maxWindSpeed_extraInitializers = [];
    let _minWindSpeed_decorators;
    let _minWindSpeed_initializers = [];
    let _minWindSpeed_extraInitializers = [];
    let _weatherMain_decorators;
    let _weatherMain_initializers = [];
    let _weatherMain_extraInitializers = [];
    let _minUvi_decorators;
    let _minUvi_initializers = [];
    let _minUvi_extraInitializers = [];
    var WeatherConditions = _classThis = class {
        constructor() {
            /** Nhiệt độ tối thiểu để kích hoạt (°C) */
            this.minTemp = __runInitializers(this, _minTemp_initializers, void 0);
            /** Nhiệt độ tối đa để kích hoạt (°C) */
            this.maxTemp = (__runInitializers(this, _minTemp_extraInitializers), __runInitializers(this, _maxTemp_initializers, void 0));
            /** Độ ẩm tối thiểu để kích hoạt (%) */
            this.minHumidity = (__runInitializers(this, _maxTemp_extraInitializers), __runInitializers(this, _minHumidity_initializers, void 0));
            /** Độ ẩm tối đa để kích hoạt (%) */
            this.maxHumidity = (__runInitializers(this, _minHumidity_extraInitializers), __runInitializers(this, _maxHumidity_initializers, void 0));
            /** Xác suất mưa tối thiểu để kích hoạt (0.0 - 1.0) */
            this.minPop = (__runInitializers(this, _maxHumidity_extraInitializers), __runInitializers(this, _minPop_initializers, void 0));
            /** Tốc độ gió tối đa để kích hoạt (m/s) */
            this.maxWindSpeed = (__runInitializers(this, _minPop_extraInitializers), __runInitializers(this, _maxWindSpeed_initializers, void 0));
            this.minWindSpeed = (__runInitializers(this, _maxWindSpeed_extraInitializers), __runInitializers(this, _minWindSpeed_initializers, void 0));
            this.weatherMain = (__runInitializers(this, _minWindSpeed_extraInitializers), __runInitializers(this, _weatherMain_initializers, void 0));
            /** Chỉ số UV tối thiểu để kích hoạt */
            this.minUvi = (__runInitializers(this, _weatherMain_extraInitializers), __runInitializers(this, _minUvi_initializers, void 0));
            __runInitializers(this, _minUvi_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "WeatherConditions");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _minTemp_decorators = [(0, mongoose_1.Prop)({ type: Number, required: false })];
        _maxTemp_decorators = [(0, mongoose_1.Prop)({ type: Number, required: false })];
        _minHumidity_decorators = [(0, mongoose_1.Prop)({ type: Number, required: false })];
        _maxHumidity_decorators = [(0, mongoose_1.Prop)({ type: Number, required: false })];
        _minPop_decorators = [(0, mongoose_1.Prop)({ type: Number, required: false })];
        _maxWindSpeed_decorators = [(0, mongoose_1.Prop)({ type: Number, required: false })];
        _minWindSpeed_decorators = [(0, mongoose_1.Prop)({ type: Number, required: false })];
        _weatherMain_decorators = [(0, mongoose_1.Prop)({ type: String, required: false })];
        _minUvi_decorators = [(0, mongoose_1.Prop)({ type: Number, required: false })];
        __esDecorate(null, null, _minTemp_decorators, { kind: "field", name: "minTemp", static: false, private: false, access: { has: obj => "minTemp" in obj, get: obj => obj.minTemp, set: (obj, value) => { obj.minTemp = value; } }, metadata: _metadata }, _minTemp_initializers, _minTemp_extraInitializers);
        __esDecorate(null, null, _maxTemp_decorators, { kind: "field", name: "maxTemp", static: false, private: false, access: { has: obj => "maxTemp" in obj, get: obj => obj.maxTemp, set: (obj, value) => { obj.maxTemp = value; } }, metadata: _metadata }, _maxTemp_initializers, _maxTemp_extraInitializers);
        __esDecorate(null, null, _minHumidity_decorators, { kind: "field", name: "minHumidity", static: false, private: false, access: { has: obj => "minHumidity" in obj, get: obj => obj.minHumidity, set: (obj, value) => { obj.minHumidity = value; } }, metadata: _metadata }, _minHumidity_initializers, _minHumidity_extraInitializers);
        __esDecorate(null, null, _maxHumidity_decorators, { kind: "field", name: "maxHumidity", static: false, private: false, access: { has: obj => "maxHumidity" in obj, get: obj => obj.maxHumidity, set: (obj, value) => { obj.maxHumidity = value; } }, metadata: _metadata }, _maxHumidity_initializers, _maxHumidity_extraInitializers);
        __esDecorate(null, null, _minPop_decorators, { kind: "field", name: "minPop", static: false, private: false, access: { has: obj => "minPop" in obj, get: obj => obj.minPop, set: (obj, value) => { obj.minPop = value; } }, metadata: _metadata }, _minPop_initializers, _minPop_extraInitializers);
        __esDecorate(null, null, _maxWindSpeed_decorators, { kind: "field", name: "maxWindSpeed", static: false, private: false, access: { has: obj => "maxWindSpeed" in obj, get: obj => obj.maxWindSpeed, set: (obj, value) => { obj.maxWindSpeed = value; } }, metadata: _metadata }, _maxWindSpeed_initializers, _maxWindSpeed_extraInitializers);
        __esDecorate(null, null, _minWindSpeed_decorators, { kind: "field", name: "minWindSpeed", static: false, private: false, access: { has: obj => "minWindSpeed" in obj, get: obj => obj.minWindSpeed, set: (obj, value) => { obj.minWindSpeed = value; } }, metadata: _metadata }, _minWindSpeed_initializers, _minWindSpeed_extraInitializers);
        __esDecorate(null, null, _weatherMain_decorators, { kind: "field", name: "weatherMain", static: false, private: false, access: { has: obj => "weatherMain" in obj, get: obj => obj.weatherMain, set: (obj, value) => { obj.weatherMain = value; } }, metadata: _metadata }, _weatherMain_initializers, _weatherMain_extraInitializers);
        __esDecorate(null, null, _minUvi_decorators, { kind: "field", name: "minUvi", static: false, private: false, access: { has: obj => "minUvi" in obj, get: obj => obj.minUvi, set: (obj, value) => { obj.minUvi = value; } }, metadata: _metadata }, _minUvi_initializers, _minUvi_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        WeatherConditions = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return WeatherConditions = _classThis;
})();
exports.WeatherConditions = WeatherConditions;
exports.WeatherConditionsSchema = mongoose_1.SchemaFactory.createForClass(WeatherConditions);
// =============================================
// MAIN SCHEMA: WeatherRule
// Mỗi document là một "luật" trong hệ chuyên gia
// =============================================
let WeatherRule = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true, collection: 'weather_rules' })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _targetCategory_decorators;
    let _targetCategory_initializers = [];
    let _targetCategory_extraInitializers = [];
    let _adviceType_decorators;
    let _adviceType_initializers = [];
    let _adviceType_extraInitializers = [];
    let _title_decorators;
    let _title_initializers = [];
    let _title_extraInitializers = [];
    let _message_decorators;
    let _message_initializers = [];
    let _message_extraInitializers = [];
    let _dataSource_decorators;
    let _dataSource_initializers = [];
    let _dataSource_extraInitializers = [];
    let _conditions_decorators;
    let _conditions_initializers = [];
    let _conditions_extraInitializers = [];
    let _priority_decorators;
    let _priority_initializers = [];
    let _priority_extraInitializers = [];
    let _isActive_decorators;
    let _isActive_initializers = [];
    let _isActive_extraInitializers = [];
    var WeatherRule = _classThis = class {
        constructor() {
            /**
             * Nhóm cây trồng mục tiêu của luật
             * 'ALL': Áp dụng cho mọi loại cây
             */
            this.targetCategory = __runInitializers(this, _targetCategory_initializers, void 0);
            /**
             * Mức độ quan trọng của lời khuyên
             * WARNING: Cảnh báo nguy hiểm (màu đỏ/cam ở frontend)
             * INFO: Thông tin tham khảo (màu xanh dương)
             * RECOMMEND: Gợi ý hành động tối ưu (màu xanh lá)
             */
            this.adviceType = (__runInitializers(this, _targetCategory_extraInitializers), __runInitializers(this, _adviceType_initializers, void 0));
            /** Tiêu đề ngắn gọn cho lời khuyên (hiển thị trên card) */
            this.title = (__runInitializers(this, _adviceType_extraInitializers), __runInitializers(this, _title_initializers, void 0));
            /** Nội dung chi tiết của lời khuyên */
            this.message = (__runInitializers(this, _title_extraInitializers), __runInitializers(this, _message_initializers, void 0));
            /** Nguồn dữ liệu thời tiết được dùng để so sánh */
            this.dataSource = (__runInitializers(this, _message_extraInitializers), __runInitializers(this, _dataSource_initializers, void 0));
            /** Tập hợp các điều kiện ngưỡng để kích hoạt luật này */
            this.conditions = (__runInitializers(this, _dataSource_extraInitializers), __runInitializers(this, _conditions_initializers, void 0));
            /** Ưu tiên hiển thị (số càng cao càng quan trọng, sort DESC) */
            this.priority = (__runInitializers(this, _conditions_extraInitializers), __runInitializers(this, _priority_initializers, void 0));
            /** Trạng thái luật - cho phép bật/tắt mà không cần xóa */
            this.isActive = (__runInitializers(this, _priority_extraInitializers), __runInitializers(this, _isActive_initializers, void 0));
            __runInitializers(this, _isActive_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "WeatherRule");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _targetCategory_decorators = [(0, mongoose_1.Prop)({
                type: String,
                enum: ['ALL', 'FRUIT', 'FLOWER', 'VEGETABLE'],
                default: 'ALL',
                required: true,
            })];
        _adviceType_decorators = [(0, mongoose_1.Prop)({
                type: String,
                enum: ['WARNING', 'INFO', 'RECOMMEND'],
                required: true,
            })];
        _title_decorators = [(0, mongoose_1.Prop)({ type: String, required: true, trim: true })];
        _message_decorators = [(0, mongoose_1.Prop)({ type: String, required: true, trim: true })];
        _dataSource_decorators = [(0, mongoose_1.Prop)({
                type: String,
                enum: ['current', 'hourly', 'daily'],
                default: 'current',
                required: true,
            })];
        _conditions_decorators = [(0, mongoose_1.Prop)({ type: exports.WeatherConditionsSchema, required: true })];
        _priority_decorators = [(0, mongoose_1.Prop)({ type: Number, default: 0 })];
        _isActive_decorators = [(0, mongoose_1.Prop)({ type: Boolean, default: true })];
        __esDecorate(null, null, _targetCategory_decorators, { kind: "field", name: "targetCategory", static: false, private: false, access: { has: obj => "targetCategory" in obj, get: obj => obj.targetCategory, set: (obj, value) => { obj.targetCategory = value; } }, metadata: _metadata }, _targetCategory_initializers, _targetCategory_extraInitializers);
        __esDecorate(null, null, _adviceType_decorators, { kind: "field", name: "adviceType", static: false, private: false, access: { has: obj => "adviceType" in obj, get: obj => obj.adviceType, set: (obj, value) => { obj.adviceType = value; } }, metadata: _metadata }, _adviceType_initializers, _adviceType_extraInitializers);
        __esDecorate(null, null, _title_decorators, { kind: "field", name: "title", static: false, private: false, access: { has: obj => "title" in obj, get: obj => obj.title, set: (obj, value) => { obj.title = value; } }, metadata: _metadata }, _title_initializers, _title_extraInitializers);
        __esDecorate(null, null, _message_decorators, { kind: "field", name: "message", static: false, private: false, access: { has: obj => "message" in obj, get: obj => obj.message, set: (obj, value) => { obj.message = value; } }, metadata: _metadata }, _message_initializers, _message_extraInitializers);
        __esDecorate(null, null, _dataSource_decorators, { kind: "field", name: "dataSource", static: false, private: false, access: { has: obj => "dataSource" in obj, get: obj => obj.dataSource, set: (obj, value) => { obj.dataSource = value; } }, metadata: _metadata }, _dataSource_initializers, _dataSource_extraInitializers);
        __esDecorate(null, null, _conditions_decorators, { kind: "field", name: "conditions", static: false, private: false, access: { has: obj => "conditions" in obj, get: obj => obj.conditions, set: (obj, value) => { obj.conditions = value; } }, metadata: _metadata }, _conditions_initializers, _conditions_extraInitializers);
        __esDecorate(null, null, _priority_decorators, { kind: "field", name: "priority", static: false, private: false, access: { has: obj => "priority" in obj, get: obj => obj.priority, set: (obj, value) => { obj.priority = value; } }, metadata: _metadata }, _priority_initializers, _priority_extraInitializers);
        __esDecorate(null, null, _isActive_decorators, { kind: "field", name: "isActive", static: false, private: false, access: { has: obj => "isActive" in obj, get: obj => obj.isActive, set: (obj, value) => { obj.isActive = value; } }, metadata: _metadata }, _isActive_initializers, _isActive_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        WeatherRule = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return WeatherRule = _classThis;
})();
exports.WeatherRule = WeatherRule;
exports.WeatherRuleSchema = mongoose_1.SchemaFactory.createForClass(WeatherRule);
// Index để tối ưu query lọc theo category và trạng thái
exports.WeatherRuleSchema.index({ targetCategory: 1, isActive: 1 });
exports.WeatherRuleSchema.index({ priority: -1 });
