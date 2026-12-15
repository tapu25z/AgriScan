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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const database_1 = require("@agri-scan/database");
let ProductsService = class ProductsService {
    productModel;
    constructor(productModel) {
        this.productModel = productModel;
    }
    async create(sellerId, createProductDto) {
        const newProduct = new this.productModel({
            ...createProductDto,
            sellerId: new mongoose_2.Types.ObjectId(sellerId),
            status: 'APPROVED', // 🔥 KHÔNG CẦN DUYỆT: Đăng xong là lên kệ bán luôn cho lẹ!
        });
        return newProduct.save();
    }
    async findAll(query) {
        const { page = 1, limit = 20, search, category, sellerId } = query;
        const skip = (page - 1) * limit;
        // Chỉ lấy sản phẩm đang bật isActive và được phép bán
        const filter = { isActive: true, status: 'APPROVED' };
        if (category)
            filter.category = category;
        if (sellerId)
            filter.sellerId = new mongoose_2.Types.ObjectId(sellerId);
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { brand: { $regex: search, $options: 'i' } },
            ];
        }
        const [data, total] = await Promise.all([
            this.productModel
                .find(filter)
                .populate('sellerId', 'fullName email') // Kéo luôn tên ông chủ gian hàng ra
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            this.productModel.countDocuments(filter),
        ]);
        return {
            data,
            pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    async findOne(id) {
        const product = await this.productModel
            .findOne({ _id: id, isActive: true })
            .populate('sellerId', 'fullName email')
            .lean();
        if (!product)
            throw new common_1.NotFoundException('Không tìm thấy sản phẩm này!');
        return product;
    }
    async update(id, userId, userRole, updateProductDto) {
        const product = await this.productModel.findById(id);
        if (!product)
            throw new common_1.NotFoundException('Sản phẩm không tồn tại!');
        // Chỉ chủ món hàng hoặc Admin mới được sửa
        if (product.sellerId.toString() !== userId &&
            userRole !== 'ADMIN') {
            throw new common_1.ForbiddenException('Bạn không có quyền chỉnh sửa sản phẩm của người khác!');
        }
        Object.assign(product, updateProductDto);
        return product.save();
    }
    async remove(id, userId, userRole) {
        const product = await this.productModel.findById(id);
        if (!product)
            throw new common_1.NotFoundException('Sản phẩm không tồn tại!');
        if (product.sellerId.toString() !== userId &&
            userRole !== 'ADMIN') {
            throw new common_1.ForbiddenException('Bạn không có quyền xóa sản phẩm của người khác!');
        }
        product.isActive = false; // Xóa mềm
        await product.save();
        return { message: 'Đã ngừng kinh doanh sản phẩm này!' };
    }
    // ==============================================================
    // CÁC HÀM HỖ TRỢ CHO ĐƠN HÀNG (GIỮ NGUYÊN)
    // ==============================================================
    async approveProduct(id, dto) {
        const product = await this.productModel.findById(id);
        if (!product)
            throw new common_1.NotFoundException('Sản phẩm không tồn tại!');
        product.status = dto.status;
        await product.save();
        return {
            message: `Đã ${dto.status === 'APPROVED' ? 'duyệt' : 'từ chối'} sản phẩm thành công!`,
        };
    }
    // Hàm này Order sẽ gọi để trừ kho khi có người mua
    async updateStockAndSold(productId, quantityToDeduct) {
        const product = await this.productModel.findById(productId);
        if (!product || !product.isActive || product.status !== 'APPROVED') {
            throw new common_1.BadRequestException(`Sản phẩm không tồn tại hoặc đã ngừng bán!`);
        }
        if (product.stock < quantityToDeduct) {
            throw new common_1.BadRequestException(`Sản phẩm ${product.name} không đủ số lượng tồn kho! (Chỉ còn ${product.stock})`);
        }
        product.stock -= quantityToDeduct;
        product.sold += quantityToDeduct;
        await product.save();
        return product;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.Product.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], ProductsService);
