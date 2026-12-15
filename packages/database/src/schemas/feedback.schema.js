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
exports.FeedbackSchema = exports.Feedback = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema");
let Feedback = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true, collection: 'feedbacks' })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _userId_decorators;
    let _userId_initializers = [];
    let _userId_extraInitializers = [];
    let _content_decorators;
    let _content_initializers = [];
    let _content_extraInitializers = [];
    let _category_decorators;
    let _category_initializers = [];
    let _category_extraInitializers = [];
    let _status_decorators;
    let _status_initializers = [];
    let _status_extraInitializers = [];
    let _adminReply_decorators;
    let _adminReply_initializers = [];
    let _adminReply_extraInitializers = [];
    let _repliedBy_decorators;
    let _repliedBy_initializers = [];
    let _repliedBy_extraInitializers = [];
    let _repliedAt_decorators;
    let _repliedAt_initializers = [];
    let _repliedAt_extraInitializers = [];
    var Feedback = _classThis = class {
        constructor() {
            this.userId = __runInitializers(this, _userId_initializers, void 0);
            this.content = (__runInitializers(this, _userId_extraInitializers), __runInitializers(this, _content_initializers, void 0));
            this.category = (__runInitializers(this, _content_extraInitializers), __runInitializers(this, _category_initializers, void 0));
            this.status = (__runInitializers(this, _category_extraInitializers), __runInitializers(this, _status_initializers, void 0));
            // Admin reply fields
            this.adminReply = (__runInitializers(this, _status_extraInitializers), __runInitializers(this, _adminReply_initializers, void 0));
            this.repliedBy = (__runInitializers(this, _adminReply_extraInitializers), __runInitializers(this, _repliedBy_initializers, void 0));
            this.repliedAt = (__runInitializers(this, _repliedBy_extraInitializers), __runInitializers(this, _repliedAt_initializers, void 0));
            __runInitializers(this, _repliedAt_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "Feedback");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _userId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, required: true, index: true })];
        _content_decorators = [(0, mongoose_1.Prop)({ required: true, minlength: 10, maxlength: 1000 })];
        _category_decorators = [(0, mongoose_1.Prop)({
                default: 'GENERAL',
                enum: ['BUG', 'FEATURE', 'COMPLAINT', 'GENERAL'],
            })];
        _status_decorators = [(0, mongoose_1.Prop)({ default: 'PENDING', enum: ['PENDING', 'REPLIED'] })];
        _adminReply_decorators = [(0, mongoose_1.Prop)({ type: String, default: null })];
        _repliedBy_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, default: null })];
        _repliedAt_decorators = [(0, mongoose_1.Prop)({ type: Date, default: null })];
        __esDecorate(null, null, _userId_decorators, { kind: "field", name: "userId", static: false, private: false, access: { has: obj => "userId" in obj, get: obj => obj.userId, set: (obj, value) => { obj.userId = value; } }, metadata: _metadata }, _userId_initializers, _userId_extraInitializers);
        __esDecorate(null, null, _content_decorators, { kind: "field", name: "content", static: false, private: false, access: { has: obj => "content" in obj, get: obj => obj.content, set: (obj, value) => { obj.content = value; } }, metadata: _metadata }, _content_initializers, _content_extraInitializers);
        __esDecorate(null, null, _category_decorators, { kind: "field", name: "category", static: false, private: false, access: { has: obj => "category" in obj, get: obj => obj.category, set: (obj, value) => { obj.category = value; } }, metadata: _metadata }, _category_initializers, _category_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status, set: (obj, value) => { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, null, _adminReply_decorators, { kind: "field", name: "adminReply", static: false, private: false, access: { has: obj => "adminReply" in obj, get: obj => obj.adminReply, set: (obj, value) => { obj.adminReply = value; } }, metadata: _metadata }, _adminReply_initializers, _adminReply_extraInitializers);
        __esDecorate(null, null, _repliedBy_decorators, { kind: "field", name: "repliedBy", static: false, private: false, access: { has: obj => "repliedBy" in obj, get: obj => obj.repliedBy, set: (obj, value) => { obj.repliedBy = value; } }, metadata: _metadata }, _repliedBy_initializers, _repliedBy_extraInitializers);
        __esDecorate(null, null, _repliedAt_decorators, { kind: "field", name: "repliedAt", static: false, private: false, access: { has: obj => "repliedAt" in obj, get: obj => obj.repliedAt, set: (obj, value) => { obj.repliedAt = value; } }, metadata: _metadata }, _repliedAt_initializers, _repliedAt_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Feedback = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Feedback = _classThis;
})();
exports.Feedback = Feedback;
exports.FeedbackSchema = mongoose_1.SchemaFactory.createForClass(Feedback);
// Index để admin lấy danh sách feedback mới nhất nhanh
exports.FeedbackSchema.index({ status: 1, createdAt: -1 });
