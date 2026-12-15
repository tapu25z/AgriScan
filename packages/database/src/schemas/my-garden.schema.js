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
exports.MyGardenSchema = exports.MyGarden = exports.DailyTask = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema");
let DailyTask = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ _id: false })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _day_decorators;
    let _day_initializers = [];
    let _day_extraInitializers = [];
    let _date_decorators;
    let _date_initializers = [];
    let _date_extraInitializers = [];
    let _weatherContext_decorators;
    let _weatherContext_initializers = [];
    let _weatherContext_extraInitializers = [];
    let _waterAction_decorators;
    let _waterAction_initializers = [];
    let _waterAction_extraInitializers = [];
    let _fertilizerAction_decorators;
    let _fertilizerAction_initializers = [];
    let _fertilizerAction_extraInitializers = [];
    let _careAction_decorators;
    let _careAction_initializers = [];
    let _careAction_extraInitializers = [];
    let _isCompleted_decorators;
    let _isCompleted_initializers = [];
    let _isCompleted_extraInitializers = [];
    var DailyTask = _classThis = class {
        constructor() {
            this.day = __runInitializers(this, _day_initializers, void 0);
            this.date = (__runInitializers(this, _day_extraInitializers), __runInitializers(this, _date_initializers, void 0));
            this.weatherContext = (__runInitializers(this, _date_extraInitializers), __runInitializers(this, _weatherContext_initializers, void 0));
            this.waterAction = (__runInitializers(this, _weatherContext_extraInitializers), __runInitializers(this, _waterAction_initializers, void 0));
            this.fertilizerAction = (__runInitializers(this, _waterAction_extraInitializers), __runInitializers(this, _fertilizerAction_initializers, void 0));
            this.careAction = (__runInitializers(this, _fertilizerAction_extraInitializers), __runInitializers(this, _careAction_initializers, void 0));
            this.isCompleted = (__runInitializers(this, _careAction_extraInitializers), __runInitializers(this, _isCompleted_initializers, void 0));
            __runInitializers(this, _isCompleted_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "DailyTask");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _day_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _date_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _weatherContext_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _waterAction_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _fertilizerAction_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _careAction_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _isCompleted_decorators = [(0, mongoose_1.Prop)({ default: false })];
        __esDecorate(null, null, _day_decorators, { kind: "field", name: "day", static: false, private: false, access: { has: obj => "day" in obj, get: obj => obj.day, set: (obj, value) => { obj.day = value; } }, metadata: _metadata }, _day_initializers, _day_extraInitializers);
        __esDecorate(null, null, _date_decorators, { kind: "field", name: "date", static: false, private: false, access: { has: obj => "date" in obj, get: obj => obj.date, set: (obj, value) => { obj.date = value; } }, metadata: _metadata }, _date_initializers, _date_extraInitializers);
        __esDecorate(null, null, _weatherContext_decorators, { kind: "field", name: "weatherContext", static: false, private: false, access: { has: obj => "weatherContext" in obj, get: obj => obj.weatherContext, set: (obj, value) => { obj.weatherContext = value; } }, metadata: _metadata }, _weatherContext_initializers, _weatherContext_extraInitializers);
        __esDecorate(null, null, _waterAction_decorators, { kind: "field", name: "waterAction", static: false, private: false, access: { has: obj => "waterAction" in obj, get: obj => obj.waterAction, set: (obj, value) => { obj.waterAction = value; } }, metadata: _metadata }, _waterAction_initializers, _waterAction_extraInitializers);
        __esDecorate(null, null, _fertilizerAction_decorators, { kind: "field", name: "fertilizerAction", static: false, private: false, access: { has: obj => "fertilizerAction" in obj, get: obj => obj.fertilizerAction, set: (obj, value) => { obj.fertilizerAction = value; } }, metadata: _metadata }, _fertilizerAction_initializers, _fertilizerAction_extraInitializers);
        __esDecorate(null, null, _careAction_decorators, { kind: "field", name: "careAction", static: false, private: false, access: { has: obj => "careAction" in obj, get: obj => obj.careAction, set: (obj, value) => { obj.careAction = value; } }, metadata: _metadata }, _careAction_initializers, _careAction_extraInitializers);
        __esDecorate(null, null, _isCompleted_decorators, { kind: "field", name: "isCompleted", static: false, private: false, access: { has: obj => "isCompleted" in obj, get: obj => obj.isCompleted, set: (obj, value) => { obj.isCompleted = value; } }, metadata: _metadata }, _isCompleted_initializers, _isCompleted_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        DailyTask = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return DailyTask = _classThis;
})();
exports.DailyTask = DailyTask;
let MyGarden = (() => {
    let _classDecorators = [(0, mongoose_1.Schema)({ timestamps: true, collection: 'my_gardens' })];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _userId_decorators;
    let _userId_initializers = [];
    let _userId_extraInitializers = [];
    let _aiLabel_decorators;
    let _aiLabel_initializers = [];
    let _aiLabel_extraInitializers = [];
    let _imageUrl_decorators;
    let _imageUrl_initializers = [];
    let _imageUrl_extraInitializers = [];
    let _plantInfo_decorators;
    let _plantInfo_initializers = [];
    let _plantInfo_extraInitializers = [];
    let _currentCondition_decorators;
    let _currentCondition_initializers = [];
    let _currentCondition_extraInitializers = [];
    let _growthStages_decorators;
    let _growthStages_initializers = [];
    let _growthStages_extraInitializers = [];
    let _currentStageIndex_decorators;
    let _currentStageIndex_initializers = [];
    let _currentStageIndex_extraInitializers = [];
    let _progressPercentage_decorators;
    let _progressPercentage_initializers = [];
    let _progressPercentage_extraInitializers = [];
    let _lastInteractionDate_decorators;
    let _lastInteractionDate_initializers = [];
    let _lastInteractionDate_extraInitializers = [];
    let _customName_decorators;
    let _customName_initializers = [];
    let _customName_extraInitializers = [];
    let _roadmapSummary_decorators;
    let _roadmapSummary_initializers = [];
    let _roadmapSummary_extraInitializers = [];
    let _userGoal_decorators;
    let _userGoal_initializers = [];
    let _userGoal_extraInitializers = [];
    let _careRoadmap_decorators;
    let _careRoadmap_initializers = [];
    let _careRoadmap_extraInitializers = [];
    let _status_decorators;
    let _status_initializers = [];
    let _status_extraInitializers = [];
    var MyGarden = _classThis = class {
        constructor() {
            this.userId = __runInitializers(this, _userId_initializers, void 0);
            // BỎ plantId, thay bằng dữ liệu định danh từ AI
            this.aiLabel = (__runInitializers(this, _userId_extraInitializers), __runInitializers(this, _aiLabel_initializers, void 0));
            this.imageUrl = (__runInitializers(this, _aiLabel_extraInitializers), __runInitializers(this, _imageUrl_initializers, void 0)); // Lưu ảnh cây của user
            this.plantInfo = (__runInitializers(this, _imageUrl_extraInitializers), __runInitializers(this, _plantInfo_initializers, void 0)); // Lưu toàn bộ JSON thông tin thực vật AI trả về (nếu là cây khỏe)
            this.currentCondition = (__runInitializers(this, _plantInfo_extraInitializers), __runInitializers(this, _currentCondition_initializers, void 0));
            this.growthStages = (__runInitializers(this, _currentCondition_extraInitializers), __runInitializers(this, _growthStages_initializers, void 0));
            this.currentStageIndex = (__runInitializers(this, _growthStages_extraInitializers), __runInitializers(this, _currentStageIndex_initializers, void 0));
            this.progressPercentage = (__runInitializers(this, _currentStageIndex_extraInitializers), __runInitializers(this, _progressPercentage_initializers, void 0));
            this.lastInteractionDate = (__runInitializers(this, _progressPercentage_extraInitializers), __runInitializers(this, _lastInteractionDate_initializers, void 0));
            this.customName = (__runInitializers(this, _lastInteractionDate_extraInitializers), __runInitializers(this, _customName_initializers, void 0));
            this.roadmapSummary = (__runInitializers(this, _customName_extraInitializers), __runInitializers(this, _roadmapSummary_initializers, void 0)); // Thêm trường này theo kết quả của Python
            this.userGoal = (__runInitializers(this, _roadmapSummary_extraInitializers), __runInitializers(this, _userGoal_initializers, void 0));
            this.careRoadmap = (__runInitializers(this, _userGoal_extraInitializers), __runInitializers(this, _careRoadmap_initializers, void 0));
            this.status = (__runInitializers(this, _careRoadmap_extraInitializers), __runInitializers(this, _status_initializers, void 0));
            __runInitializers(this, _status_extraInitializers);
        }
    };
    __setFunctionName(_classThis, "MyGarden");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _userId_decorators = [(0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, required: true, index: true })];
        _aiLabel_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _imageUrl_decorators = [(0, mongoose_1.Prop)()];
        _plantInfo_decorators = [(0, mongoose_1.Prop)({ type: Object })];
        _currentCondition_decorators = [(0, mongoose_1.Prop)({ default: 'Khỏe mạnh' })];
        _growthStages_decorators = [(0, mongoose_1.Prop)({ type: [String], default: [] })];
        _currentStageIndex_decorators = [(0, mongoose_1.Prop)({ default: 0 })];
        _progressPercentage_decorators = [(0, mongoose_1.Prop)({ default: 0 })];
        _lastInteractionDate_decorators = [(0, mongoose_1.Prop)({ default: Date.now })];
        _customName_decorators = [(0, mongoose_1.Prop)({ required: true })];
        _roadmapSummary_decorators = [(0, mongoose_1.Prop)()];
        _userGoal_decorators = [(0, mongoose_1.Prop)({ enum: ['HEAL_DISEASE', 'GET_FRUIT', 'GET_FLOWER', 'MAINTAIN'], required: true })];
        _careRoadmap_decorators = [(0, mongoose_1.Prop)({ type: [DailyTask], default: [] })];
        _status_decorators = [(0, mongoose_1.Prop)({ enum: ['IN_PROGRESS', 'COMPLETED', 'FAILED'], default: 'IN_PROGRESS' })];
        __esDecorate(null, null, _userId_decorators, { kind: "field", name: "userId", static: false, private: false, access: { has: obj => "userId" in obj, get: obj => obj.userId, set: (obj, value) => { obj.userId = value; } }, metadata: _metadata }, _userId_initializers, _userId_extraInitializers);
        __esDecorate(null, null, _aiLabel_decorators, { kind: "field", name: "aiLabel", static: false, private: false, access: { has: obj => "aiLabel" in obj, get: obj => obj.aiLabel, set: (obj, value) => { obj.aiLabel = value; } }, metadata: _metadata }, _aiLabel_initializers, _aiLabel_extraInitializers);
        __esDecorate(null, null, _imageUrl_decorators, { kind: "field", name: "imageUrl", static: false, private: false, access: { has: obj => "imageUrl" in obj, get: obj => obj.imageUrl, set: (obj, value) => { obj.imageUrl = value; } }, metadata: _metadata }, _imageUrl_initializers, _imageUrl_extraInitializers);
        __esDecorate(null, null, _plantInfo_decorators, { kind: "field", name: "plantInfo", static: false, private: false, access: { has: obj => "plantInfo" in obj, get: obj => obj.plantInfo, set: (obj, value) => { obj.plantInfo = value; } }, metadata: _metadata }, _plantInfo_initializers, _plantInfo_extraInitializers);
        __esDecorate(null, null, _currentCondition_decorators, { kind: "field", name: "currentCondition", static: false, private: false, access: { has: obj => "currentCondition" in obj, get: obj => obj.currentCondition, set: (obj, value) => { obj.currentCondition = value; } }, metadata: _metadata }, _currentCondition_initializers, _currentCondition_extraInitializers);
        __esDecorate(null, null, _growthStages_decorators, { kind: "field", name: "growthStages", static: false, private: false, access: { has: obj => "growthStages" in obj, get: obj => obj.growthStages, set: (obj, value) => { obj.growthStages = value; } }, metadata: _metadata }, _growthStages_initializers, _growthStages_extraInitializers);
        __esDecorate(null, null, _currentStageIndex_decorators, { kind: "field", name: "currentStageIndex", static: false, private: false, access: { has: obj => "currentStageIndex" in obj, get: obj => obj.currentStageIndex, set: (obj, value) => { obj.currentStageIndex = value; } }, metadata: _metadata }, _currentStageIndex_initializers, _currentStageIndex_extraInitializers);
        __esDecorate(null, null, _progressPercentage_decorators, { kind: "field", name: "progressPercentage", static: false, private: false, access: { has: obj => "progressPercentage" in obj, get: obj => obj.progressPercentage, set: (obj, value) => { obj.progressPercentage = value; } }, metadata: _metadata }, _progressPercentage_initializers, _progressPercentage_extraInitializers);
        __esDecorate(null, null, _lastInteractionDate_decorators, { kind: "field", name: "lastInteractionDate", static: false, private: false, access: { has: obj => "lastInteractionDate" in obj, get: obj => obj.lastInteractionDate, set: (obj, value) => { obj.lastInteractionDate = value; } }, metadata: _metadata }, _lastInteractionDate_initializers, _lastInteractionDate_extraInitializers);
        __esDecorate(null, null, _customName_decorators, { kind: "field", name: "customName", static: false, private: false, access: { has: obj => "customName" in obj, get: obj => obj.customName, set: (obj, value) => { obj.customName = value; } }, metadata: _metadata }, _customName_initializers, _customName_extraInitializers);
        __esDecorate(null, null, _roadmapSummary_decorators, { kind: "field", name: "roadmapSummary", static: false, private: false, access: { has: obj => "roadmapSummary" in obj, get: obj => obj.roadmapSummary, set: (obj, value) => { obj.roadmapSummary = value; } }, metadata: _metadata }, _roadmapSummary_initializers, _roadmapSummary_extraInitializers);
        __esDecorate(null, null, _userGoal_decorators, { kind: "field", name: "userGoal", static: false, private: false, access: { has: obj => "userGoal" in obj, get: obj => obj.userGoal, set: (obj, value) => { obj.userGoal = value; } }, metadata: _metadata }, _userGoal_initializers, _userGoal_extraInitializers);
        __esDecorate(null, null, _careRoadmap_decorators, { kind: "field", name: "careRoadmap", static: false, private: false, access: { has: obj => "careRoadmap" in obj, get: obj => obj.careRoadmap, set: (obj, value) => { obj.careRoadmap = value; } }, metadata: _metadata }, _careRoadmap_initializers, _careRoadmap_extraInitializers);
        __esDecorate(null, null, _status_decorators, { kind: "field", name: "status", static: false, private: false, access: { has: obj => "status" in obj, get: obj => obj.status, set: (obj, value) => { obj.status = value; } }, metadata: _metadata }, _status_initializers, _status_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        MyGarden = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return MyGarden = _classThis;
})();
exports.MyGarden = MyGarden;
exports.MyGardenSchema = mongoose_1.SchemaFactory.createForClass(MyGarden);
