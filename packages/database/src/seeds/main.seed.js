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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv = __importStar(require("dotenv"));
const path = __importStar(require("path"));
// Import Schemas
const Weather_rule_schema_1 = require("../schemas/Weather-rule.schema");
const product_schema_1 = require("../schemas/product.schema");
const order_schema_1 = require("../schemas/order.schema");
// Import Data (Hoặc bạn có thể copy trực tiếp mảng dữ liệu vào đây)
// Ở đây tôi giả định bạn đã export các mảng dữ liệu từ các file trước
const weather_rules_seed_1 = __importDefault(require("./weather-rules.seed"));
const products_seed_1 = __importDefault(require("./products.seed"));
const orders_seed_1 = __importDefault(require("./orders.seed"));
dotenv.config({ path: path.resolve(__dirname, '../../../../backend/api/.env') });
async function runMasterSeed() {
    const URI = process.env.DB_URI || 'mongodb://admin:secretPassword@localhost:27018/agriscan?authSource=admin';
    try {
        console.log('🚀 --- BẮT ĐẦU QUÁ TRÌNH MASTER SEED ---');
        await mongoose_1.default.connect(URI);
        console.log('✅ Kết nối MongoDB thành công!');
        // Khởi tạo Models
        const WeatherRuleModel = mongoose_1.default.model('WeatherRule', Weather_rule_schema_1.WeatherRuleSchema);
        const ProductModel = mongoose_1.default.model('Product', product_schema_1.ProductSchema);
        const OrderModel = mongoose_1.default.model('Order', order_schema_1.OrderSchema);
        // 1. Dọn dẹp dữ liệu cũ
        console.log('🧹 Đang dọn dẹp dữ liệu cũ...');
        await Promise.all([
            WeatherRuleModel.deleteMany({}),
            ProductModel.deleteMany({}),
            OrderModel.deleteMany({})
        ]);
        // 2. Chèn dữ liệu mới
        console.log('📥 Đang nạp dữ liệu mới...');
        // Lưu ý: Nên seed Product trước Order vì Order phụ thuộc vào ID Product
        await WeatherRuleModel.insertMany(weather_rules_seed_1.default);
        console.log(`- Đã thêm ${weather_rules_seed_1.default.length} Weather Rules`);
        await ProductModel.insertMany(products_seed_1.default);
        console.log(`- Đã thêm ${products_seed_1.default.length} Products`);
        await OrderModel.insertMany(orders_seed_1.default);
        console.log(`- Đã thêm ${orders_seed_1.default.length} Orders`);
        console.log('✨ --- TẤT CẢ DỮ LIỆU ĐÃ ĐƯỢC SEED THÀNH CÔNG! ---');
    }
    catch (error) {
        console.error('❌ Lỗi Master Seed:', error);
    }
    finally {
        await mongoose_1.default.disconnect();
        process.exit();
    }
}
runMasterSeed();
