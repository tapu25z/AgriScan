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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyGardenController = void 0;
const common_1 = require("@nestjs/common");
const my_garden_service_1 = require("./my-garden.service");
const my_garden_dto_1 = require("./dto/my-garden.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let MyGardenController = class MyGardenController {
    myGardenService;
    constructor(myGardenService) {
        this.myGardenService = myGardenService;
    }
    async getUserGarden(req) {
        const userId = req.user.userId;
        return this.myGardenService.getUserGarden(userId);
    }
    async addPlantToGarden(req, dto) {
        const userId = req.user.userId;
        return this.myGardenService.addPlantToGarden({ userId, ...dto });
    }
    async dailyCheckIn(req, gardenId, dto) {
        const userId = req.user.userId;
        // BUG 6 FIX: truyền đủ imageUrl, lat, lon xuống service
        return this.myGardenService.dailyCheckIn(gardenId, userId, dto.currentDay, dto.imageUrl, dto.lat, dto.lon);
    }
    async removePlant(req, gardenId) {
        const userId = req.user.userId;
        return this.myGardenService.removePlantFromGarden(gardenId, userId);
    }
};
exports.MyGardenController = MyGardenController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MyGardenController.prototype, "getUserGarden", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_b = typeof my_garden_dto_1.AddPlantToGardenDto !== "undefined" && my_garden_dto_1.AddPlantToGardenDto) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], MyGardenController.prototype, "addPlantToGarden", null);
__decorate([
    (0, common_1.Post)(':id/check-in'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_c = typeof my_garden_dto_1.DailyCheckInDto !== "undefined" && my_garden_dto_1.DailyCheckInDto) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], MyGardenController.prototype, "dailyCheckIn", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], MyGardenController.prototype, "removePlant", null);
exports.MyGardenController = MyGardenController = __decorate([
    (0, common_1.Controller)('my-garden'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard) // Bắt buộc user phải đăng nhập mới được dùng
    ,
    __metadata("design:paramtypes", [typeof (_a = typeof my_garden_service_1.MyGardenService !== "undefined" && my_garden_service_1.MyGardenService) === "function" ? _a : Object])
], MyGardenController);
