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
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyGardenSchema = exports.MyGarden = exports.DailyTask = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./user.schema");
let DailyTask = class DailyTask {
};
exports.DailyTask = DailyTask;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], DailyTask.prototype, "day", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", typeof (_a = typeof Date !== "undefined" && Date) === "function" ? _a : Object)
], DailyTask.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], DailyTask.prototype, "weatherContext", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], DailyTask.prototype, "waterAction", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], DailyTask.prototype, "fertilizerAction", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], DailyTask.prototype, "careAction", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], DailyTask.prototype, "isCompleted", void 0);
exports.DailyTask = DailyTask = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], DailyTask);
let MyGarden = class MyGarden {
};
exports.MyGarden = MyGarden;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: user_schema_1.User.name, required: true, index: true }),
    __metadata("design:type", Object)
], MyGarden.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], MyGarden.prototype, "aiLabel", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], MyGarden.prototype, "imageUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], MyGarden.prototype, "plantInfo", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'Khỏe mạnh' }),
    __metadata("design:type", String)
], MyGarden.prototype, "currentCondition", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], MyGarden.prototype, "growthStages", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], MyGarden.prototype, "currentStageIndex", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], MyGarden.prototype, "progressPercentage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: Date.now }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], MyGarden.prototype, "lastInteractionDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], MyGarden.prototype, "customName", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], MyGarden.prototype, "roadmapSummary", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['HEAL_DISEASE', 'GET_FRUIT', 'GET_FLOWER', 'MAINTAIN'], required: true }),
    __metadata("design:type", String)
], MyGarden.prototype, "userGoal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [DailyTask], default: [] }),
    __metadata("design:type", Array)
], MyGarden.prototype, "careRoadmap", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['IN_PROGRESS', 'COMPLETED', 'FAILED'], default: 'IN_PROGRESS' }),
    __metadata("design:type", String)
], MyGarden.prototype, "status", void 0);
exports.MyGarden = MyGarden = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'my_gardens' })
], MyGarden);
exports.MyGardenSchema = mongoose_1.SchemaFactory.createForClass(MyGarden);
