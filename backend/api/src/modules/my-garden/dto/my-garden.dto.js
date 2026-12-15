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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DailyCheckInDto = exports.AddPlantToGardenDto = void 0;
const class_validator_1 = require("class-validator");
class AddPlantToGardenDto {
    // BUG 3 FIX: Tách riêng plant_name và disease_name từ ViT model output
    // ViT trả về: { plant_name: "Cà chua", disease_name: "Đốm vòng" | "Khỏe mạnh" }
    // Backend cần cả 2 để build prompt đúng cho /plant_garden
    plantName; // Tên cây từ ViT (VD: "Cà chua", "Hoa hồng")
    diseaseName; // Tên bệnh từ ViT hoặc "Khỏe mạnh" nếu cây khỏe
    imageUrl; // Ảnh người dùng vừa quét (để hiển thị trong vườn)
    customName;
    userGoal; // VD: 'GET_FRUIT', 'HEAL_DISEASE', 'GENERAL_CARE'
    lat;
    lon;
}
exports.AddPlantToGardenDto = AddPlantToGardenDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], AddPlantToGardenDto.prototype, "plantName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], AddPlantToGardenDto.prototype, "diseaseName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AddPlantToGardenDto.prototype, "imageUrl", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AddPlantToGardenDto.prototype, "customName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], AddPlantToGardenDto.prototype, "userGoal", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], AddPlantToGardenDto.prototype, "lat", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], AddPlantToGardenDto.prototype, "lon", void 0);
class DailyCheckInDto {
    currentDay;
    // BUG 6 FIX: imageUrl bắt buộc cho daily check-in
    // Theo spec: "mỗi ngày người dùng phải chụp 1 ảnh để AI phân tích tình trạng cây"
    // Frontend phải upload ảnh trước (qua /scan/analyze) rồi gửi URL về đây
    imageUrl;
    // Toạ độ để lấy thời tiết ngày hôm đó
    lat;
    lon;
}
exports.DailyCheckInDto = DailyCheckInDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], DailyCheckInDto.prototype, "currentDay", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DailyCheckInDto.prototype, "imageUrl", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], DailyCheckInDto.prototype, "lat", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], DailyCheckInDto.prototype, "lon", void 0);
