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
exports.DiseaseSchema = exports.Disease = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Treatment = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)()];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _biological_decorators;
    let _biological_initializers = [];
    let _biological_extraInitializers = [];
    let _chemical_decorators;
    let _chemical_initializers = [];
    let _chemical_extraInitializers = [];
    let _preventive_decorators;
    let _preventive_initializers = [];
    let _preventive_extraInitializers = [];
    var Treatment = _classThis = class {
        constructor() {
            this.biological = __runInitializers(this, _biological_initializers, void 0); // Biện pháp sinh học
            this.chemical = (__runInitializers(this, _biological_extraInitializers), __runInitializers(this, _chemical_initializers, void 0)); // Biện pháp hóa học
            this.preventive = (__runInitializers(this, _chemical_extraInitializers), __runInitializers(this, _preventive_initializers, void 0)); // Biện pháp phòng ngừa
            __runInitializers(this, _preventive_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "Treatment");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _biological_decorators = [(0, mongoose_1.Prop)([String])];
        _chemical_decorators = [(0, mongoose_1.Prop)([String])];
        _preventive_decorators = [(0, mongoose_1.Prop)([String])];
        __esDecorate(null, null, _biological_decorators, { kind: "field", name: "biological", static: false, private: false, access: { has: obj => "biological" in obj, get: obj => obj.biological, set: (obj, value) => { obj.biological = value; } }, metadata: _metadata }, _biological_initializers, _biological_extraInitializers);
        __esDecorate(null, null, _chemical_decorators, { kind: "field", name: "chemical", static: false, private: false, access: { has: obj => "chemical" in obj, get: obj => obj.chemical, set: (obj, value) => { obj.chemical = value; } }, metadata: _metadata }, _chemical_initializers, _chemical_extraInitializers);
        __esDecorate(null, null, _preventive_decorators, { kind: "field", name: "preventive", static: false, private: false, access: { has: obj => "preventive" in obj, get: obj => obj.preventive, set: (obj, value) => { obj.preventive = value; } }, metadata: _metadata }, _preventive_initializers, _preventive_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Treatment = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Treatment = _classThis;
})();
let Disease = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _name_decorators;
    let _name_initializers = [];
    let _name_extraInitializers = [];
    let _pathogen_decorators;
    let _pathogen_initializers = [];
    let _pathogen_extraInitializers = [];
    let _commonName_decorators;
    let _commonName_initializers = [];
    let _commonName_extraInitializers = [];
    let _description_decorators;
    let _description_initializers = [];
    let _description_extraInitializers = [];
    let _type_decorators;
    let _type_initializers = [];
    let _type_extraInitializers = [];
    let _symptoms_decorators;
    let _symptoms_initializers = [];
    let _symptoms_extraInitializers = [];
    let _treatments_decorators;
    let _treatments_initializers = [];
    let _treatments_extraInitializers = [];
    let _status_decorators;
    let _status_initializers = [];
    let _status_extraInitializers = [];
    var Disease = _classThis = class {
        constructor() {
            this.name = __runInitializers(this, _name_initializers, void 0); // Tên bệnh
            // ĐỔI required: false vì AI data không có pathogen cụ thể
            this.pathogen = (__runInitializers(this, _name_extraInitializers), __runInitializers(this, _pathogen_initializers, void 0));
            this.commonName = (__runInitializers(this, _pathogen_extraInitializers), __runInitializers(this, _commonName_initializers, void 0));
            this.description = (__runInitializers(this, _commonName_extraInitializers), __runInitializers(this, _description_initializers, void 0));
            this.type = (__runInitializers(this, _description_extraInitializers), __runInitializers(this, _type_initializers, void 0));
            this.symptoms = (__runInitializers(this, _type_extraInitializers), __runInitializers(this, _symptoms_initializers, void 0)); // Danh sách triệu chứng
            this.treatments = (__runInitializers(this, _symptoms_extraInitializers), __runInitializers(this, _treatments_initializers, void 0)); // Phác đồ điều trị
            // 🔥 THÊM MỚI: Trạng thái phê duyệt
            this.status = (__runInitializers(this, _treatments_extraInitializers), __runInitializers(this, _status_initializers, void 0));
            __runInitializers(this, _status_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "Disease");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _name_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _pathogen_decorators = [(0, mongoose_1.Prop)({ type: String, default: null })];
        _commonName_decorators = [(0, mongoose_1.Prop)({ type: String, default: null })];
        _description_decorators = [(0, mongoose_1.Prop)({ type: String, default: null })];
        _type_decorators = [(0, mongoose_1.Prop)({ enum: ['FUNGUS', 'BACTERIA', 'VIRUS', 'PEST', 'NUTRIENT', 'HEALTHY'] })];
        _symptoms_decorators = [(0, mongoose_1.Prop)([String])];
        _treatments_decorators = [(0, mongoose_1.Prop)({ type: Treatment })];
        _status_decorators = [(0, mongoose_1.Prop)({ enum: ['APPROVED', 'PENDING', 'REJECTED'], default: 'PENDING' })];
        __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: obj => "name" in obj, get: obj => obj.name, set: (obj, value) => { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
        __esDecorate(null, null, _pathogen_decorators, { kind: "field", name: "pathogen", static: false, private: false, access: { has: obj => "pathogen" in obj, get: obj => obj.pathogen, set: (obj, value) => { obj.pathogen = value; } }, metadata: _metadata }, _pathogen_initializers, _pathogen_extraInitializers);
        __esDecorate(null, null, _commonName_decorators, { kind: "field", name: "commonName", static: false, private: false, access: { has: obj => "commonName" in obj, get: obj => obj.commonName, set: (obj, value) => { obj.commonName = value; } }, metadata: _metadata }, _commonName_initializers, _commonName_extraInitializers);
        __esDecorate(null, null, _description_decorators, { kind: "field", name: "description", static: false, private: false, access: { has: obj => "description" in obj, get: obj => obj.description, set: (obj, value) => { obj.description = value; } }, metadata: _metadata }, _description_initializers, _description_extraInitializers);
        __esDecorate(null, null, _type_decorators, { kind: "field", name: "type", static: false, private: false, access: { has: obj => "type" in obj, get: obj => obj.type, set: (obj, value) => { obj.type = value; } }, metadata: _metadata }, _type_initializers, _type_extraInitializers);
        __esDecorate(null, null, _symptoms_decorators, { kind: "field", name: "symptoms", static: false, private: false, access: { has: obj => "symptoms" in obj, get: obj => obj.symptoms, set: (obj, value) => { obj.symptoms = value; } }, metadata: _metadata }, _symptoms_initializers, _symptoms_extraInitializers);
        __esDecorate(null, null, _treatments_decorators, { kind: "field", name: "treatments", static: false, private: false, access: { has: obj => "treatments" in obj, get: obj => obj.treatments, set: (obj, value) => { obj.treatments = value; } }, metadata: _metadata }, _treatments_initializers, _treatments_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status, set: (obj, value) => { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Disease = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Disease = _classThis;
})();
exports.Disease = Disease;
exports.DiseaseSchema = mongoose_1.SchemaFactory.createForClass(Disease);
