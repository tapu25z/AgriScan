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
var StorageService_1;
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const storage_1 = require("@google-cloud/storage");
const crypto_1 = require("crypto");
const path_1 = require("path");
const promises_1 = require("fs/promises");
/**
 * StorageService — wrapper GCS dùng chung cho toàn hệ thống.
 *
 * Cùng cấu hình / bucket với luồng quét ảnh (ai-scan). Tách ra service riêng
 * để các module khác (garden check-in, upload chung...) tái sử dụng thay vì
 * tự khởi tạo Storage client rải rác.
 */
let StorageService = StorageService_1 = class StorageService {
    configService;
    logger = new common_1.Logger(StorageService_1.name);
    storage;
    bucketName;
    constructor(configService) {
        this.configService = configService;
        this.bucketName = this.configService.get('GCS_BUCKET_NAME', '');
        const projectId = this.configService.get('GCS_PROJECT_ID');
        const clientEmail = this.configService.get('GCS_CLIENT_EMAIL');
        const privateKey = this.configService.get('GCS_PRIVATE_KEY');
        const storageOptions = { projectId };
        // Local dùng Key trong .env; Server tự động dùng ADC (Application Default Credentials)
        if (clientEmail && privateKey) {
            try {
                const formattedPrivateKey = privateKey
                    .replace(/^"|"$/g, '')
                    .replace(/\\n/g, '\n');
                storageOptions.credentials = {
                    client_email: clientEmail,
                    private_key: formattedPrivateKey,
                };
                this.logger.log('☁️ GCS Init: Đang chạy bằng Private Key (Local Mode)');
            }
            catch (error) {
                this.logger.error('❌ Lỗi Parse Private Key GCS. Kiểm tra lại file .env!', error);
            }
        }
        else {
            this.logger.log('☁️ GCS Init: Không tìm thấy Key, tự động dùng ADC (Server Mode)');
        }
        this.storage = new storage_1.Storage(storageOptions);
    }
    /**
     * Upload 1 file ảnh lên GCS, trả về public URL.
     * @param file   file multer (buffer + mimetype)
     * @param folder thư mục trên bucket, mặc định 'uploads' (scan dùng 'scans')
     */
    async uploadImage(file, folder = 'uploads') {
        if (!this.bucketName) {
            if (!file?.buffer) {
                throw new Error('Không tìm thấy dữ liệu ảnh để lưu.');
            }
            const uploadDir = this.configService.get('LOCAL_UPLOAD_DIR', (0, path_1.join)(process.cwd(), 'uploads'));
            const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '');
            const safeExt = (0, path_1.extname)(file.originalname || '.jpg').toLowerCase() || '.jpg';
            const filename = `${(0, crypto_1.randomUUID)()}${safeExt}`;
            const directory = (0, path_1.join)(uploadDir, safeFolder);
            await (0, promises_1.mkdir)(directory, { recursive: true });
            await (0, promises_1.writeFile)((0, path_1.join)(directory, filename), file.buffer);
            const apiBaseUrl = this.configService.get('PUBLIC_API_URL', `http://localhost:${this.configService.get('PORT', 4000)}`).replace(/\/$/, '');
            return `${apiBaseUrl}/uploads/${safeFolder}/${filename}`;
        }
        return new Promise((resolve, reject) => {
            if (!file || !file.buffer) {
                return reject(new Error('Không tìm thấy dữ liệu ảnh để upload.'));
            }
            const bucket = this.storage.bucket(this.bucketName);
            const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
            const ext = (0, path_1.extname)(file.originalname || '.jpg');
            const filename = `${folder}/${uniqueSuffix}${ext}`;
            const blob = bucket.file(filename);
            const blobStream = blob.createWriteStream({
                resumable: false,
                contentType: file.mimetype,
            });
            blobStream.on('error', (err) => {
                this.logger.error(`❌ Lỗi ghi file lên GCS: ${err.message}`, err.stack);
                reject(new Error('Quá trình lưu ảnh thất bại. Vui lòng thử lại sau.'));
            });
            blobStream.on('finish', () => {
                const publicUrl = `https://storage.googleapis.com/${this.bucketName}/${blob.name}`;
                this.logger.log(`✅ Upload thành công: ${publicUrl}`);
                resolve(publicUrl);
            });
            blobStream.end(file.buffer);
        });
    }
};
exports.StorageService = StorageService;
exports.StorageService = StorageService = StorageService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], StorageService);
