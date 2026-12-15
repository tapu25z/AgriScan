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
exports.PlantSchema = exports.Plant = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = __importDefault(require("mongoose"));
let Plant = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _commonName_decorators;
    let _commonName_initializers = [];
    let _commonName_extraInitializers = [];
    let _scientificName_decorators;
    let _scientificName_initializers = [];
    let _scientificName_extraInitializers = [];
    let _family_decorators;
    let _family_initializers = [];
    let _family_extraInitializers = [];
    let _description_decorators;
    let _description_initializers = [];
    let _description_extraInitializers = [];
    let _images_decorators;
    let _images_initializers = [];
    let _images_extraInitializers = [];
    let _uses_decorators;
    let _uses_initializers = [];
    let _uses_extraInitializers = [];
    let _care_decorators;
    let _care_initializers = [];
    let _care_extraInitializers = [];
    let _category_decorators;
    let _category_initializers = [];
    let _category_extraInitializers = [];
    let _growthRate_decorators;
    let _growthRate_initializers = [];
    let _growthRate_extraInitializers = [];
    let _light_decorators;
    let _light_initializers = [];
    let _light_extraInitializers = [];
    let _water_decorators;
    let _water_initializers = [];
    let _water_extraInitializers = [];
    let _height_decorators;
    let _height_initializers = [];
    let _height_extraInitializers = [];
    let _floweringTime_decorators;
    let _floweringTime_initializers = [];
    let _floweringTime_extraInitializers = [];
    let _suitableLocation_decorators;
    let _suitableLocation_initializers = [];
    let _suitableLocation_extraInitializers = [];
    let _soil_decorators;
    let _soil_initializers = [];
    let _soil_extraInitializers = [];
    let _status_decorators;
    let _status_initializers = [];
    let _status_extraInitializers = [];
    let _diseases_decorators;
    let _diseases_initializers = [];
    let _diseases_extraInitializers = [];
    var Plant = _classThis = class {
        constructor() {
            this.commonName = __runInitializers(this, _commonName_initializers, void 0);
            this.scientificName = (__runInitializers(this, _commonName_extraInitializers), __runInitializers(this, _scientificName_initializers, void 0));
            this.family = (__runInitializers(this, _scientificName_extraInitializers), __runInitializers(this, _family_initializers, void 0));
            this.description = (__runInitializers(this, _family_extraInitializers), __runInitializers(this, _description_initializers, void 0));
            this.images = (__runInitializers(this, _description_extraInitializers), __runInitializers(this, _images_initializers, void 0));
            // 🔥 THÊM CÁC TRƯỜNG TỪ FRONTEND
            this.uses = (__runInitializers(this, _images_extraInitializers), __runInitializers(this, _uses_initializers, void 0));
            this.care = (__runInitializers(this, _uses_extraInitializers), __runInitializers(this, _care_initializers, void 0));
            this.category = (__runInitializers(this, _care_extraInitializers), __runInitializers(this, _category_initializers, void 0));
            this.growthRate = (__runInitializers(this, _category_extraInitializers), __runInitializers(this, _growthRate_initializers, void 0));
            this.light = (__runInitializers(this, _growthRate_extraInitializers), __runInitializers(this, _light_initializers, void 0));
            this.water = (__runInitializers(this, _light_extraInitializers), __runInitializers(this, _water_initializers, void 0));
            this.height = (__runInitializers(this, _water_extraInitializers), __runInitializers(this, _height_initializers, void 0));
            this.floweringTime = (__runInitializers(this, _height_extraInitializers), __runInitializers(this, _floweringTime_initializers, void 0));
            this.suitableLocation = (__runInitializers(this, _floweringTime_extraInitializers), __runInitializers(this, _suitableLocation_initializers, void 0));
            this.soil = (__runInitializers(this, _suitableLocation_extraInitializers), __runInitializers(this, _soil_initializers, void 0));
            this.status = (__runInitializers(this, _soil_extraInitializers), __runInitializers(this, _status_initializers, void 0));
            this.diseases = (__runInitializers(this, _status_extraInitializers), __runInitializers(this, _diseases_initializers, void 0));
            __runInitializers(this, _diseases_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "Plant");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _commonName_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _scientificName_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _family_decorators = [(0, mongoose_1.Prop)()];
        _description_decorators = [(0, mongoose_1.Prop)()];
        _images_decorators = [(0, mongoose_1.Prop)([String])];
        _uses_decorators = [(0, mongoose_1.Prop)()];
        _care_decorators = [(0, mongoose_1.Prop)()];
        _category_decorators = [(0, mongoose_1.Prop)([String])];
        _growthRate_decorators = [(0, mongoose_1.Prop)({
                type: String,
                enum: ['Slow', 'Medium', 'Fast', 'Rất nhanh', 'Nhanh', 'Trung bình', 'Chậm'], // Thêm vào đây
                default: 'Medium'
            })];
        _light_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _water_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _height_decorators = [(0, mongoose_1.Prop)()];
        _floweringTime_decorators = [(0, mongoose_1.Prop)()];
        _suitableLocation_decorators = [(0, mongoose_1.Prop)()];
        _soil_decorators = [(0, mongoose_1.Prop)()];
        _status_decorators = [(0, mongoose_1.Prop)({ enum: ['APPROVED', 'PENDING', 'REJECTED'], default: 'PENDING' })];
        _diseases_decorators = [(0, mongoose_1.Prop)({ type: [{ type: mongoose_2.default.Schema.Types.ObjectId, ref: 'Disease' }] })];
        __esDecorate(null, null, _commonName_decorators, { kind: "field", name: "commonName", static: false, private: false, access: { has: obj => "commonName" in obj, get: obj => obj.commonName, set: (obj, value) => { obj.commonName = value; } }, metadata: _metadata }, _commonName_initializers, _commonName_extraInitializers);
        __esDecorate(null, null, _scientificName_decorators, { kind: "field", name: "scientificName", static: false, private: false, access: { has: obj => "scientificName" in obj, get: obj => obj.scientificName, set: (obj, value) => { obj.scientificName = value; } }, metadata: _metadata }, _scientificName_initializers, _scientificName_extraInitializers);
        __esDecorate(null, null, _family_decorators, { kind: "field", name: "family", static: false, private: false, access: { has: obj => "family" in obj, get: obj => obj.family, set: (obj, value) => { obj.family = value; } }, metadata: _metadata }, _family_initializers, _family_extraInitializers);
        __esDecorate(null, null, _description_decorators, { kind: "field", name: "description", static: false, private: false, access: { has: obj => "description" in obj, get: obj => obj.description, set: (obj, value) => { obj.description = value; } }, metadata: _metadata }, _description_initializers, _description_extraInitializers);
        __esDecorate(null, null, _images_decorators, { kind: "field", name: "images", static: false, private: false, access: { has: obj => "images" in obj, get: obj => obj.images, set: (obj, value) => { obj.images = value; } }, metadata: _metadata }, _images_initializers, _images_extraInitializers);
        __esDecorate(null, null, _uses_decorators, { kind: "field", name: "uses", static: false, private: false, access: { has: obj => "uses" in obj, get: obj => obj.uses, set: (obj, value) => { obj.uses = value; } }, metadata: _metadata }, _uses_initializers, _uses_extraInitializers);
        __esDecorate(null, null, _care_decorators, { kind: "field", name: "care", static: false, private: false, access: { has: obj => "care" in obj, get: obj => obj.care, set: (obj, value) => { obj.care = value; } }, metadata: _metadata }, _care_initializers, _care_extraInitializers);
        __esDecorate(null, null, _category_decorators, { kind: "field", name: "category", static: false, private: false, access: { has: obj => "category" in obj, get: obj => obj.category, set: (obj, value) => { obj.category = value; } }, metadata: _metadata }, _category_initializers, _category_extraInitializers);
        __esDecorate(null, null, _growthRate_decorators, { kind: "field", name: "growthRate", static: false, private: false, access: { has: obj => "growthRate" in obj, get: obj => obj.growthRate, set: (obj, value) => { obj.growthRate = value; } }, metadata: _metadata }, _growthRate_initializers, _growthRate_extraInitializers);
        __esDecorate(null, null, _light_decorators, { kind: "field", name: "light", static: false, private: false, access: { has: obj => "light" in obj, get: obj => obj.light, set: (obj, value) => { obj.light = value; } }, metadata: _metadata }, _light_initializers, _light_extraInitializers);
        __esDecorate(null, null, _water_decorators, { kind: "field", name: "water", static: false, private: false, access: { has: obj => "water" in obj, get: obj => obj.water, set: (obj, value) => { obj.water = value; } }, metadata: _metadata }, _water_initializers, _water_extraInitializers);
        __esDecorate(null, null, _height_decorators, { kind: "field", name: "height", static: false, private: false, access: { has: obj => "height" in obj, get: obj => obj.height, set: (obj, value) => { obj.height = value; } }, metadata: _metadata }, _height_initializers, _height_extraInitializers);
        __esDecorate(null, null, _floweringTime_decorators, { kind: "field", name: "floweringTime", static: false, private: false, access: { has: obj => "floweringTime" in obj, get: obj => obj.floweringTime, set: (obj, value) => { obj.floweringTime = value; } }, metadata: _metadata }, _floweringTime_initializers, _floweringTime_extraInitializers);
        __esDecorate(null, null, _suitableLocation_decorators, { kind: "field", name: "suitableLocation", static: false, private: false, access: { has: obj => "suitableLocation" in obj, get: obj => obj.suitableLocation, set: (obj, value) => { obj.suitableLocation = value; } }, metadata: _metadata }, _suitableLocation_initializers, _suitableLocation_extraInitializers);
        __esDecorate(null, null, _soil_decorators, { kind: "field", name: "soil", static: false, private: false, access: { has: obj => "soil" in obj, get: obj => obj.soil, set: (obj, value) => { obj.soil = value; } }, metadata: _metadata }, _soil_initializers, _soil_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status, set: (obj, value) => { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, null, _diseases_decorators, { kind: "field", name: "diseases", static: false, private: false, access: { has: obj => "diseases" in obj, get: obj => obj.diseases, set: (obj, value) => { obj.diseases = value; } }, metadata: _metadata }, _diseases_initializers, _diseases_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Plant = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Plant = _classThis;
})();
exports.Plant = Plant;
exports.PlantSchema = mongoose_1.SchemaFactory.createForClass(Plant);
