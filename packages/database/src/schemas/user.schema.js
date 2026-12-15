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
exports.UserSchema = exports.User = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let User = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _email_decorators;
    let _email_initializers = [];
    let _email_extraInitializers = [];
    let _password_decorators;
    let _password_initializers = [];
    let _password_extraInitializers = [];
    let _fullName_decorators;
    let _fullName_initializers = [];
    let _fullName_extraInitializers = [];
    let _role_decorators;
    let _role_initializers = [];
    let _role_extraInitializers = [];
    let _googleId_decorators;
    let _googleId_initializers = [];
    let _googleId_extraInitializers = [];
    let _facebookId_decorators;
    let _facebookId_initializers = [];
    let _facebookId_extraInitializers = [];
    let _authProviders_decorators;
    let _authProviders_initializers = [];
    let _authProviders_extraInitializers = [];
    let _isPasswordSet_decorators;
    let _isPasswordSet_initializers = [];
    let _isPasswordSet_extraInitializers = [];
    let _plan_decorators;
    let _plan_initializers = [];
    let _plan_extraInitializers = [];
    let _planExpiresAt_decorators;
    let _planExpiresAt_initializers = [];
    let _planExpiresAt_extraInitializers = [];
    let _dailyImageCount_decorators;
    let _dailyImageCount_initializers = [];
    let _dailyImageCount_extraInitializers = [];
    let _dailyPromptCount_decorators;
    let _dailyPromptCount_initializers = [];
    let _dailyPromptCount_extraInitializers = [];
    let _lastResetDate_decorators;
    let _lastResetDate_initializers = [];
    let _lastResetDate_extraInitializers = [];
    var User = _classThis = class {
        constructor() {
            this.email = __runInitializers(this, _email_initializers, void 0);
            // ✅ THAY ĐỔI: Không còn required vì OAuth user chưa có mật khẩu ban đầu
            this.password = (__runInitializers(this, _email_extraInitializers), __runInitializers(this, _password_initializers, void 0));
            this.fullName = (__runInitializers(this, _password_extraInitializers), __runInitializers(this, _fullName_initializers, void 0));
            this.role = (__runInitializers(this, _fullName_extraInitializers), __runInitializers(this, _role_initializers, void 0));
            // ── OAUTH FIELDS ─────────────────────────────────────────────────────────────
            // Google OAuth ID (sparse cho phép nhiều document có giá trị null)
            this.googleId = (__runInitializers(this, _role_extraInitializers), __runInitializers(this, _googleId_initializers, void 0));
            // Facebook OAuth ID
            this.facebookId = (__runInitializers(this, _googleId_extraInitializers), __runInitializers(this, _facebookId_initializers, void 0));
            // Các phương thức đăng nhập đã liên kết: ['local'], ['google'], ['local','google']
            this.authProviders = (__runInitializers(this, _facebookId_extraInitializers), __runInitializers(this, _authProviders_initializers, void 0));
            // false = OAuth user chưa thiết lập mật khẩu, true = đã có mật khẩu
            this.isPasswordSet = (__runInitializers(this, _authProviders_extraInitializers), __runInitializers(this, _isPasswordSet_initializers, void 0));
            // ── PLAN FIELDS ──────────────────────────────────────────────────────────────
            this.plan = (__runInitializers(this, _isPasswordSet_extraInitializers), __runInitializers(this, _plan_initializers, void 0));
            this.planExpiresAt = (__runInitializers(this, _plan_extraInitializers), __runInitializers(this, _planExpiresAt_initializers, void 0));
            // ── RATE LIMIT FIELDS ────────────────────────────────────────────────────────
            this.dailyImageCount = (__runInitializers(this, _planExpiresAt_extraInitializers), __runInitializers(this, _dailyImageCount_initializers, void 0));
            this.dailyPromptCount = (__runInitializers(this, _dailyImageCount_extraInitializers), __runInitializers(this, _dailyPromptCount_initializers, void 0));
            this.lastResetDate = (__runInitializers(this, _dailyPromptCount_extraInitializers), __runInitializers(this, _lastResetDate_initializers, void 0));
            // Do `timestamps: true` — Mongoose tự thêm khi lưu; khai báo để có kiểu.
            this.createdAt = __runInitializers(this, _lastResetDate_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "User");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _email_decorators = [(0, mongoose_1.Prop)({ required: true, unique: true })];
        _password_decorators = [(0, mongoose_1.Prop)({ type: String, default: null, required: false })];
        _fullName_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _role_decorators = [(0, mongoose_1.Prop)({ default: 'FARMER', enum: ['FARMER', 'EXPERT', 'ADMIN'] })];
        _googleId_decorators = [(0, mongoose_1.Prop)({ type: String, default: null, sparse: true })];
        _facebookId_decorators = [(0, mongoose_1.Prop)({ type: String, default: null, sparse: true })];
        _authProviders_decorators = [(0, mongoose_1.Prop)({ type: [String], default: [], enum: ['local', 'google', 'facebook'] })];
        _isPasswordSet_decorators = [(0, mongoose_1.Prop)({ default: false })];
        _plan_decorators = [(0, mongoose_1.Prop)({ default: 'FREE', enum: ['FREE', 'PREMIUM', 'VIP'] })];
        _planExpiresAt_decorators = [(0, mongoose_1.Prop)({ type: Date, default: null })];
        _dailyImageCount_decorators = [(0, mongoose_1.Prop)({ default: 0 })];
        _dailyPromptCount_decorators = [(0, mongoose_1.Prop)({ default: 0 })];
        _lastResetDate_decorators = [(0, mongoose_1.Prop)({ type: Date, default: Date.now })];
        __esDecorate(null, null, _email_decorators, { kind: "field", name: "email", static: false, private: false, access: { has: obj => "email" in obj, get: obj => obj.email, set: (obj, value) => { obj.email = value; } }, metadata: _metadata }, _email_initializers, _email_extraInitializers);
        __esDecorate(null, null, _password_decorators, { kind: "field", name: "password", static: false, private: false, access: { has: obj => "password" in obj, get: obj => obj.password, set: (obj, value) => { obj.password = value; } }, metadata: _metadata }, _password_initializers, _password_extraInitializers);
        __esDecorate(null, null, _fullName_decorators, { kind: "field", name: "fullName", static: false, private: false, access: { has: obj => "fullName" in obj, get: obj => obj.fullName, set: (obj, value) => { obj.fullName = value; } }, metadata: _metadata }, _fullName_initializers, _fullName_extraInitializers);
        __esDecorate(null, null, _role_decorators, { kind: "field", name: "role", static: false, private: false, access: { has: obj => "role" in obj, get: obj => obj.role, set: (obj, value) => { obj.role = value; } }, metadata: _metadata }, _role_initializers, _role_extraInitializers);
        __esDecorate(null, null, _googleId_decorators, { kind: "field", name: "googleId", static: false, private: false, access: { has: obj => "googleId" in obj, get: obj => obj.googleId, set: (obj, value) => { obj.googleId = value; } }, metadata: _metadata }, _googleId_initializers, _googleId_extraInitializers);
        __esDecorate(null, null, _facebookId_decorators, { kind: "field", name: "facebookId", static: false, private: false, access: { has: obj => "facebookId" in obj, get: obj => obj.facebookId, set: (obj, value) => { obj.facebookId = value; } }, metadata: _metadata }, _facebookId_initializers, _facebookId_extraInitializers);
        __esDecorate(null, null, _authProviders_decorators, { kind: "field", name: "authProviders", static: false, private: false, access: { has: obj => "authProviders" in obj, get: obj => obj.authProviders, set: (obj, value) => { obj.authProviders = value; } }, metadata: _metadata }, _authProviders_initializers, _authProviders_extraInitializers);
        __esDecorate(null, null, _isPasswordSet_decorators, { kind: "field", name: "isPasswordSet", static: false, private: false, access: { has: obj => "isPasswordSet" in obj, get: obj => obj.isPasswordSet, set: (obj, value) => { obj.isPasswordSet = value; } }, metadata: _metadata }, _isPasswordSet_initializers, _isPasswordSet_extraInitializers);
        __esDecorate(null, null, _plan_decorators, { kind: "field", name: "plan", static: false, private: false, access: { has: obj => "plan" in obj, get: obj => obj.plan, set: (obj, value) => { obj.plan = value; } }, metadata: _metadata }, _plan_initializers, _plan_extraInitializers);
        __esDecorate(null, null, _planExpiresAt_decorators, { kind: "field", name: "planExpiresAt", static: false, private: false, access: { has: obj => "planExpiresAt" in obj, get: obj => obj.planExpiresAt, set: (obj, value) => { obj.planExpiresAt = value; } }, metadata: _metadata }, _planExpiresAt_initializers, _planExpiresAt_extraInitializers);
        __esDecorate(null, null, _dailyImageCount_decorators, { kind: "field", name: "dailyImageCount", static: false, private: false, access: { has: obj => "dailyImageCount" in obj, get: obj => obj.dailyImageCount, set: (obj, value) => { obj.dailyImageCount = value; } }, metadata: _metadata }, _dailyImageCount_initializers, _dailyImageCount_extraInitializers);
        __esDecorate(null, null, _dailyPromptCount_decorators, { kind: "field", name: "dailyPromptCount", static: false, private: false, access: { has: obj => "dailyPromptCount" in obj, get: obj => obj.dailyPromptCount, set: (obj, value) => { obj.dailyPromptCount = value; } }, metadata: _metadata }, _dailyPromptCount_initializers, _dailyPromptCount_extraInitializers);
        __esDecorate(null, null, _lastResetDate_decorators, { kind: "field", name: "lastResetDate", static: false, private: false, access: { has: obj => "lastResetDate" in obj, get: obj => obj.lastResetDate, set: (obj, value) => { obj.lastResetDate = value; } }, metadata: _metadata }, _lastResetDate_initializers, _lastResetDate_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        User = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return User = _classThis;
})();
exports.User = User;
exports.UserSchema = mongoose_1.SchemaFactory.createForClass(User);
