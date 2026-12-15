"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PlantsService_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlantsService = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const database_1 = require("@agri-scan/database");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const common_1 = require("@nestjs/common");
let PlantsService = PlantsService_1 = class PlantsService {
    plantModel;
    diseaseModel;
    logger = new common_1.Logger(PlantsService_1.name);
    constructor(plantModel, diseaseModel) {
        this.plantModel = plantModel;
        this.diseaseModel = diseaseModel;
    }
    async onApplicationBootstrap() {
        const count = await this.plantModel.countDocuments();
        if (count === 0) {
            // Lần đầu tiên: DB trống → seed toàn bộ
            console.log('🌱 DB trống, đang seed dữ liệu lần đầu...');
            try {
                const result = await this.seedData();
                console.log(result.message);
            }
            catch (error) {
                console.error('⚠️ Seed thất bại:', error.message);
            }
        }
        else {
            // DB đã có data → chỉ sync (upsert) không xóa, im lặng để không spam log
            console.log(`🌱 DB đã có ${count} cây. Đang đồng bộ dữ liệu AI...`);
            try {
                const result = await this.seedData();
                console.log(result.message);
            }
            catch (error) {
                console.error('⚠️ Sync thất bại:', error.message);
            }
        }
    }
    async findDiseaseByLabel(label) {
        if (!label)
            return null;
        try {
            // 1. Tìm chính xác theo tên
            let disease = await this.diseaseModel
                .findOne({
                name: { $regex: label, $options: 'i' },
            })
                .exec();
            if (disease)
                return disease;
            // 2. Nếu không có, tách label (format: "Plant___Disease")
            const cleanLabel = label.replace(/___/g, ' ').replace(/_/g, ' ');
            const words = cleanLabel.split(' ');
            if (words.length > 1) {
                // Bỏ tên cây, chỉ lấy tên bệnh (phần sau)
                const diseaseName = words.slice(1).join(' ');
                disease = await this.diseaseModel
                    .findOne({
                    name: { $regex: diseaseName, $options: 'i' },
                })
                    .exec();
                if (disease)
                    return disease;
            }
            this.logger.warn(`Không tìm thấy disease cho label: ${label}`);
            return null;
        }
        catch (error) {
            this.logger.error('Lỗi khi tìm disease:', error);
            return null;
        }
    }
    // 1. Lấy danh sách cây (Chỉ lấy APPROVED hoặc data cũ chưa có trường status)
    async findAllPlants() {
        return this.plantModel
            .find({
            $or: [{ status: 'APPROVED' }, { status: { $exists: false } }],
        })
            .select('commonName scientificName family images status category growthRate light water')
            .exec();
    }
    // 2. Lấy chi tiết 1 loại cây
    async findPlantById(id) {
        const plant = await this.plantModel
            .findById(id)
            .populate('diseases')
            .exec();
        if (!plant) {
            throw new common_1.NotFoundException(`Không tìm thấy cây với ID: ${id}`);
        }
        return plant;
    }
    // 3. Tìm bệnh theo tên
    async findDiseaseByName(diseaseName) {
        return this.diseaseModel.findOne({ name: diseaseName }).exec();
    }
    // 🔥 4. THÊM MỚI: Xử lý người dùng đóng góp dữ liệu cây trồng
    async contributePlant(plantData) {
        const newPlant = new this.plantModel({
            ...plantData,
            status: 'PENDING', // Luôn ép về PENDING khi user gửi
        });
        return newPlant.save();
    }
    async seedData() {
        try {
            // 1. ĐỌC FILE CÂY TRỒNG
            const plantsPath = path.join(process.cwd(), '..', 'ai-service', 'data', 'plant_knowledge.json');
            const plantsRawData = fs.readFileSync(plantsPath, 'utf-8');
            const plantsList = JSON.parse(plantsRawData);
            const plantDocs = [];
            for (const plantData of plantsList) {
                const plant = await this.plantModel.findOneAndUpdate({ scientificName: plantData.scientificName }, plantData, { upsert: true, new: true });
                // 🔥 Bổ sung kiểm tra plant tồn tại để tránh lỗi strict null check
                if (plant) {
                    plant.diseases = []; // Reset mảng bệnh trước khi nối lại
                    await plant.save();
                    plantDocs.push(plant);
                }
            }
            // 2. ĐỌC FILE BỆNH TỪ TEAM AI
            const diseasePath = path.join(process.cwd(), '..', 'ai-service', 'data', 'plant_knowledge.json');
            const diseaseRawData = fs.readFileSync(diseasePath, 'utf-8');
            const diseaseList = JSON.parse(diseaseRawData);
            let diseaseCount = 0;
            for (const diseaseData of diseaseList) {
                const isHealthy = diseaseData.type === 'HEALTHY' ||
                    (diseaseData.name?.toLowerCase().includes('healthy') ?? false);
                const savedDisease = await this.diseaseModel.findOneAndUpdate({ name: diseaseData.name }, diseaseData, // Truyền trực tiếp object JSON vào
                { upsert: true, new: true });
                diseaseCount++;
                const commonNameString = diseaseData.commonName || '';
                const match = commonNameString.match(/\((.*?)\)/);
                if (savedDisease && match && match[1]) {
                    const scientificNameFromDisease = match[1];
                    // Tìm cây tương ứng đã được insert ở bước 1
                    const targetPlant = plantDocs.find((p) => p.scientificName === scientificNameFromDisease);
                    if (targetPlant && !isHealthy) {
                        // Chỉ nhét các bệnh thực sự vào mảng diseases của cây.
                        // Schema khai `diseases: Disease[]` nhưng runtime lưu ObjectId (ref) → cast.
                        const diseaseIds = targetPlant.diseases;
                        const diseaseIdStr = String(savedDisease._id);
                        const hasDisease = diseaseIds.some((id) => id.toString() === diseaseIdStr);
                        if (!hasDisease) {
                            diseaseIds.push(savedDisease._id);
                            await targetPlant.save();
                        }
                    }
                }
            }
            return {
                message: `Đã bơm thành công ${plantDocs.length} cây và ${diseaseCount} bệnh vào Database! 🌳`,
            };
        }
        catch (error) {
            console.error('Lỗi khi bơm dữ liệu:', error);
            throw new Error('Bơm dữ liệu thất bại, vui lòng kiểm tra lại đường dẫn file JSON.');
        }
    }
};
exports.PlantsService = PlantsService;
exports.PlantsService = PlantsService = PlantsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.Plant.name)),
    __param(1, (0, mongoose_1.InjectModel)(database_1.Disease.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object])
], PlantsService);
