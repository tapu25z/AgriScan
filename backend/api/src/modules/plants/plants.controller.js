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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlantsController = void 0;
const common_1 = require("@nestjs/common");
const plants_service_1 = require("./plants.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
let PlantsController = class PlantsController {
    plantsService;
    constructor(plantsService) {
        this.plantsService = plantsService;
    }
    async getAllPlants() {
        return this.plantsService.findAllPlants();
    }
    async getPlantDetail(id) {
        return this.plantsService.findPlantById(id);
    }
    async seedPlantData() {
        return this.plantsService.seedData();
    }
    // 🔥 THÊM MỚI: Endpoint gửi đóng góp cây trồng (Tự động vào hàng đợi)
    async contributePlant(plantData) {
        // Có thể tạo DTO sau để validate chặt chẽ hơn
        return this.plantsService.contributePlant(plantData);
    }
};
exports.PlantsController = PlantsController;
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)('USER', 'ADMIN'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PlantsController.prototype, "getAllPlants", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)('USER', 'ADMIN'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PlantsController.prototype, "getPlantDetail", null);
__decorate([
    (0, common_1.Post)('seed'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PlantsController.prototype, "seedPlantData", null);
__decorate([
    (0, common_1.Post)('contribute'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, roles_decorator_1.Roles)('USER', 'ADMIN'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof Partial !== "undefined" && Partial) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], PlantsController.prototype, "contributePlant", null);
exports.PlantsController = PlantsController = __decorate([
    (0, common_1.Controller)('plants')
    // @UseGuards(JwtAuthGuard, RolesGuard)
    // @Roles('ADMIN')
    ,
    __metadata("design:paramtypes", [typeof (_a = typeof plants_service_1.PlantsService !== "undefined" && plants_service_1.PlantsService) === "function" ? _a : Object])
], PlantsController);
