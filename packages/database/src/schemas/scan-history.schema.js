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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScanHistorySchema = exports.ScanHistory = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = __importDefault(require("mongoose"));
let AIPrediction = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)()];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _diseaseId_decorators;
    let _diseaseId_initializers = [];
    let _diseaseId_extraInitializers = [];
    let _confidence_decorators;
    let _confidence_initializers = [];
    let _confidence_extraInitializers = [];
    var AIPrediction = _classThis = class {
        constructor() {
            this.diseaseId = __runInitializers(this, _diseaseId_initializers, void 0);
            this.confidence = (__runInitializers(this, _diseaseId_extraInitializers), __runInitializers(this, _confidence_initializers, void 0)); // Độ tin cậy (0.95 = 95%)
            __runInitializers(this, _confidence_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "AIPrediction");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _diseaseId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.default.Schema.Types.ObjectId, ref: 'Disease' })];
        _confidence_decorators = [(0, mongoose_1.Prop)()];
        __esDecorate(null, null, _diseaseId_decorators, { kind: "field", name: "diseaseId", static: false, private: false, access: { has: obj => "diseaseId" in obj, get: obj => obj.diseaseId, set: (obj, value) => { obj.diseaseId = value; } }, metadata: _metadata }, _diseaseId_initializers, _diseaseId_extraInitializers);
        __esDecorate(null, null, _confidence_decorators, { kind: "field", name: "confidence", static: false, private: false, access: { has: obj => "confidence" in obj, get: obj => obj.confidence, set: (obj, value) => { obj.confidence = value; } }, metadata: _metadata }, _confidence_initializers, _confidence_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AIPrediction = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AIPrediction = _classThis;
})();
let ScanHistory = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _userId_decorators;
    let _userId_initializers = [];
    let _userId_extraInitializers = [];
    let _imageUrl_decorators;
    let _imageUrl_initializers = [];
    let _imageUrl_extraInitializers = [];
    let _aiPredictions_decorators;
    let _aiPredictions_initializers = [];
    let _aiPredictions_extraInitializers = [];
    let _isAccurate_decorators;
    let _isAccurate_initializers = [];
    let _isAccurate_extraInitializers = [];
    let _status_decorators;
    let _status_initializers = [];
    let _status_extraInitializers = [];
    let _errorMessage_decorators;
    let _errorMessage_initializers = [];
    let _errorMessage_extraInitializers = [];
    let _scannedAt_decorators;
    let _scannedAt_initializers = [];
    let _scannedAt_extraInitializers = [];
    var ScanHistory = _classThis = class {
        constructor() {
            this.userId = __runInitializers(this, _userId_initializers, void 0);
            this.imageUrl = (__runInitializers(this, _userId_extraInitializers), __runInitializers(this, _imageUrl_initializers, void 0));
            this.aiPredictions = (__runInitializers(this, _imageUrl_extraInitializers), __runInitializers(this, _aiPredictions_initializers, void 0));
            this.isAccurate = (__runInitializers(this, _aiPredictions_extraInitializers), __runInitializers(this, _isAccurate_initializers, void 0));
            this.status = (__runInitializers(this, _isAccurate_extraInitializers), __runInitializers(this, _status_initializers, void 0));
            this.errorMessage = (__runInitializers(this, _status_extraInitializers), __runInitializers(this, _errorMessage_initializers, void 0));
            this.scannedAt = (__runInitializers(this, _errorMessage_extraInitializers), __runInitializers(this, _scannedAt_initializers, void 0));
            // Do `timestamps: true` — Mongoose tự thêm khi lưu; khai báo để có kiểu.
            this.createdAt = __runInitializers(this, _scannedAt_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "ScanHistory");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _userId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.default.Schema.Types.ObjectId, ref: 'User', required: true })];
        _imageUrl_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _aiPredictions_decorators = [(0, mongoose_1.Prop)([AIPrediction])];
        _isAccurate_decorators = [(0, mongoose_1.Prop)({ type: Boolean, default: null })];
        _status_decorators = [(0, mongoose_1.Prop)({
                enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'],
                default: 'PENDING', // FIX: Phải là PENDING, Consumer sẽ cập nhật thành COMPLETED sau khi xử lý xong
            })];
        _errorMessage_decorators = [(0, mongoose_1.Prop)({ type: String, default: null })];
        _scannedAt_decorators = [(0, mongoose_1.Prop)({ default: () => new Date() })];
        __esDecorate(null, null, _userId_decorators, { kind: "field", name: "userId", static: false, private: false, access: { has: obj => "userId" in obj, get: obj => obj.userId, set: (obj, value) => { obj.userId = value; } }, metadata: _metadata }, _userId_initializers, _userId_extraInitializers);
        __esDecorate(null, null, _imageUrl_decorators, { kind: "field", name: "imageUrl", static: false, private: false, access: { has: obj => "imageUrl" in obj, get: obj => obj.imageUrl, set: (obj, value) => { obj.imageUrl = value; } }, metadata: _metadata }, _imageUrl_initializers, _imageUrl_extraInitializers);
        __esDecorate(null, null, _aiPredictions_decorators, { kind: "field", name: "aiPredictions", static: false, private: false, access: { has: obj => "aiPredictions" in obj, get: obj => obj.aiPredictions, set: (obj, value) => { obj.aiPredictions = value; } }, metadata: _metadata }, _aiPredictions_initializers, _aiPredictions_extraInitializers);
        __esDecorate(null, null, _isAccurate_decorators, { kind: "field", name: "isAccurate", static: false, private: false, access: { has: obj => "isAccurate" in obj, get: obj => obj.isAccurate, set: (obj, value) => { obj.isAccurate = value; } }, metadata: _metadata }, _isAccurate_initializers, _isAccurate_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status, set: (obj, value) => { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, null, _errorMessage_decorators, { kind: "field", name: "errorMessage", static: false, private: false, access: { has: obj => "errorMessage" in obj, get: obj => obj.errorMessage, set: (obj, value) => { obj.errorMessage = value; } }, metadata: _metadata }, _errorMessage_initializers, _errorMessage_extraInitializers);
        __esDecorate(null, null, _scannedAt_decorators, { kind: "field", name: "scannedAt", static: false, private: false, access: { has: obj => "scannedAt" in obj, get: obj => obj.scannedAt, set: (obj, value) => { obj.scannedAt = value; } }, metadata: _metadata }, _scannedAt_initializers, _scannedAt_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ScanHistory = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ScanHistory = _classThis;
})();
exports.ScanHistory = ScanHistory;
exports.ScanHistorySchema = mongoose_1.SchemaFactory.createForClass(ScanHistory);
