"use strict";
/**
 * upload.api.ts — Upload ảnh chung (GCS) dùng cho Web & Mobile.
 *
 * Backend: POST /api/upload/image (multipart/form-data, field 'image')
 *          → trả về { url: string } là public URL trên GCS.
 *
 * Cần đăng nhập (JWT). Dùng cho: check-in vườn (mobile), avatar, ảnh feedback...
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadApi = void 0;
const axios_client_1 = require("./axios-client");
const constants_1 = require("../constants");
exports.uploadApi = {
    /**
     * Upload 1 ảnh, trả về public URL.
     * POST /api/upload/image
     */
    uploadImage: async (file) => {
        const formData = new FormData();
        // RN FormData chấp nhận object { uri, name, type }; web dùng File/Blob trực tiếp
        formData.append("image", file);
        const res = await axios_client_1.axiosClient.post(constants_1.API_ENDPOINTS.UPLOAD.IMAGE, formData, { headers: { "Content-Type": "multipart/form-data" }, timeout: 60000 });
        return res.data;
    },
};
