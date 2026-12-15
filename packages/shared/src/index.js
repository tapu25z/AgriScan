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
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.helloWorld = exports.otpSchema = exports.forgotPasswordSchema = exports.isValidImageFile = exports.APP_DESCRIPTION = void 0;
// Types
__exportStar(require("./types"), exports);
// Constants
__exportStar(require("./constants"), exports);
// Utilities
__exportStar(require("./utils"), exports);
// Schemas
__exportStar(require("./schemas"), exports);
// i18n (lõi đa ngôn ngữ — dữ liệu + hàm thuần, không phụ thuộc React)
__exportStar(require("./i18n"), exports);
// Explicit exports to ensure TS sees them
var app_constants_1 = require("./constants/app.constants");
Object.defineProperty(exports, "APP_DESCRIPTION", { enumerable: true, get: function () { return app_constants_1.APP_DESCRIPTION; } });
var validation_utils_1 = require("./utils/validation.utils");
Object.defineProperty(exports, "isValidImageFile", { enumerable: true, get: function () { return validation_utils_1.isValidImageFile; } });
var auth_schema_1 = require("./schemas/auth.schema");
Object.defineProperty(exports, "forgotPasswordSchema", { enumerable: true, get: function () { return auth_schema_1.forgotPasswordSchema; } });
Object.defineProperty(exports, "otpSchema", { enumerable: true, get: function () { return auth_schema_1.otpSchema; } });
// APIs
__exportStar(require("./api/token-manager"), exports);
__exportStar(require("./api/axios-client"), exports);
__exportStar(require("./api/scan.api"), exports);
__exportStar(require("./api/plant.api"), exports);
__exportStar(require("./api/auth.api"), exports);
__exportStar(require("./api/user.api"), exports);
__exportStar(require("./api/weather.api"), exports);
__exportStar(require("./api/admin.api"), exports);
__exportStar(require("./api/product.api"), exports);
__exportStar(require("./api/order.api"), exports);
__exportStar(require("./api/my-garden.api"), exports);
__exportStar(require("./api/upload.api"), exports);
// Feature types
__exportStar(require("./types/weather.types"), exports);
__exportStar(require("./types/my-garden.types"), exports);
__exportStar(require("./types/admin.types"), exports);
const helloWorld = () => {
    return "Hello from Shared Logic!";
};
exports.helloWorld = helloWorld;
