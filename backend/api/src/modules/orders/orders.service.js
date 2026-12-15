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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const database_1 = require("@agri-scan/database");
let OrdersService = class OrdersService {
    orderModel;
    productModel;
    constructor(orderModel, productModel) {
        this.orderModel = orderModel;
        this.productModel = productModel;
    }
    // 🔥 ĐÃ GỠ BỎ TRANSACTION ĐỂ CHẠY ĐƯỢC TRÊN MONGODB LOCAL
    async createOrder(buyerId, dto) {
        let totalAmount = 0;
        const orderItems = [];
        for (const item of dto.items) {
            // Tìm sản phẩm bình thường không cần .session()
            const product = await this.productModel.findById(item.productId);
            if (!product || !product.isActive || product.status !== 'APPROVED') {
                throw new common_1.BadRequestException(`Sản phẩm ${item.productId} không tồn tại hoặc đã ngừng bán!`);
            }
            if (product.sellerId.toString() !== dto.sellerId) {
                throw new common_1.BadRequestException(`Sản phẩm ${product.name} không thuộc về gian hàng này!`);
            }
            if (product.stock < item.quantity) {
                throw new common_1.BadRequestException(`Sản phẩm ${product.name} chỉ còn ${product.stock} sản phẩm!`);
            }
            totalAmount += product.price * item.quantity;
            orderItems.push({
                productId: product._id,
                quantity: item.quantity,
                priceAtPurchase: product.price,
            });
            // Trừ stock trực tiếp vào DB
            await this.productModel.findByIdAndUpdate(product._id, {
                $inc: { stock: -item.quantity, sold: item.quantity },
            });
        }
        // Tạo đơn hàng trực tiếp
        const newOrder = await this.orderModel.create({
            buyerId: new mongoose_2.Types.ObjectId(buyerId),
            sellerId: new mongoose_2.Types.ObjectId(dto.sellerId),
            items: orderItems,
            totalAmount,
            shippingAddress: dto.shippingAddress,
            phoneNumber: dto.phoneNumber,
            paymentMethod: dto.paymentMethod,
            orderStatus: 'PENDING',
            paymentStatus: 'UNPAID',
        });
        return newOrder;
    }
    // 2. NGƯỜI MUA: Xem lịch sử đơn hàng của mình
    async getBuyerOrders(buyerId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.orderModel
                .find({ buyerId: new mongoose_2.Types.ObjectId(buyerId) })
                .populate('sellerId', 'fullName email shopName') // Lấy tên shop
                .populate('items.productId', 'name images price') // Lấy hình ảnh, tên món hàng
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            this.orderModel.countDocuments({ buyerId: new mongoose_2.Types.ObjectId(buyerId) }),
        ]);
        return {
            data,
            pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    // 3. NGƯỜI BÁN (SHOP): Xem danh sách khách đặt hàng
    async getSellerOrders(sellerId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.orderModel
                .find({ sellerId: new mongoose_2.Types.ObjectId(sellerId) })
                .populate('buyerId', 'fullName email') // Lấy tên người mua
                .populate('items.productId', 'name images')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            this.orderModel.countDocuments({
                sellerId: new mongoose_2.Types.ObjectId(sellerId),
            }),
        ]);
        return {
            data,
            pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
        };
    }
    // 4. NGƯỜI BÁN / ADMIN: Cập nhật trạng thái đơn (Xác nhận, Đang giao, Hủy...)
    async updateOrderStatus(orderId, userId, userRole, dto) {
        const order = await this.orderModel.findById(orderId);
        if (!order)
            throw new common_1.NotFoundException('Không tìm thấy hóa đơn này!');
        const isSeller = order.sellerId.toString() === userId;
        const isBuyer = order.buyerId.toString() === userId;
        const isAdmin = userRole === 'ADMIN';
        // Chỉ Chủ Shop hoặc Admin mới có quyền đổi trạng thái đơn
        if (!isSeller && !isAdmin && !isBuyer) {
            throw new common_1.ForbiddenException('Bạn không có quyền thao tác trên đơn hàng này!');
        }
        // Buyer chỉ được cancel khi đơn còn PENDING (chưa xử lý)
        if (isBuyer && !isSeller && !isAdmin) {
            if (dto.status !== 'CANCELLED') {
                throw new common_1.ForbiddenException('Người mua chỉ có thể hủy đơn hàng!');
            }
            if (order.orderStatus !== 'PENDING') {
                throw new common_1.BadRequestException('Không thể hủy đơn đã được xác nhận hoặc đang giao!');
            }
            // Override cancelReason cho buyer
            order.cancelReason = dto.cancelReason || 'Người mua hủy đơn';
        }
        // Nếu Hủy đơn hàng -> Phải hoàn lại tồn kho cho sản phẩm
        if (dto.status === 'CANCELLED' && order.orderStatus !== 'CANCELLED') {
            for (const item of order.items) {
                await this.productModel.findByIdAndUpdate(item.productId, {
                    $inc: { stock: item.quantity, sold: -item.quantity },
                });
            }
            order.cancelReason = dto.cancelReason || 'Người bán hủy đơn';
        }
        // Cập nhật trạng thái
        order.orderStatus = dto.status;
        // Nếu giao thành công COD thì tự động set thành Đã thanh toán
        if (dto.status === 'DELIVERED' && order.paymentMethod === 'COD') {
            order.paymentStatus = 'PAID';
        }
        await order.save();
        return { message: `Đã cập nhật trạng thái đơn hàng thành ${dto.status}` };
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.Order.name)),
    __param(1, (0, mongoose_1.InjectModel)(database_1.Product.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object])
], OrdersService);
