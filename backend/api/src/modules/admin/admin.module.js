"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const database_1 = require("@agri-scan/database");
const admin_dashboard_service_1 = require("./admin-dashboard.service");
const admin_users_service_1 = require("./admin-users.service");
const admin_reports_service_1 = require("./admin-reports.service");
const admin_feedback_service_1 = require("./admin-feedback.service");
const admin_controller_1 = require("./admin.controller");
let AdminModule = class AdminModule {
};
exports.AdminModule = AdminModule;
exports.AdminModule = AdminModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: database_1.User.name, schema: database_1.UserSchema },
                { name: database_1.Feedback.name, schema: database_1.FeedbackSchema },
                { name: database_1.Payment.name, schema: database_1.PaymentSchema },
                { name: database_1.ScanHistory.name, schema: database_1.ScanHistorySchema },
                { name: database_1.ChatHistory.name, schema: database_1.ChatHistorySchema },
            ]),
        ],
        controllers: [admin_controller_1.AdminController],
        providers: [
            admin_dashboard_service_1.AdminDashboardService,
            admin_users_service_1.AdminUsersService,
            admin_reports_service_1.AdminReportsService,
            admin_feedback_service_1.AdminFeedbackService,
        ],
    })
], AdminModule);
