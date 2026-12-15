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
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const common_1 = require("@nestjs/common");
const admin_dashboard_service_1 = require("./admin-dashboard.service");
const admin_users_service_1 = require("./admin-users.service");
const admin_reports_service_1 = require("./admin-reports.service");
const admin_feedback_service_1 = require("./admin-feedback.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const get_report_dto_1 = require("./dto/get-report.dto");
const reply_feedback_dto_1 = require("./dto/reply-feedback.dto");
const admin_user_dto_1 = require("./dto/admin-user.dto");
// ── Guard dùng chung cho toàn bộ Admin routes ──────────────────
const AdminGuards = [jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard];
let AdminController = class AdminController {
    dashboardService;
    usersService;
    reportsService;
    feedbackService;
    constructor(dashboardService, usersService, reportsService, feedbackService) {
        this.dashboardService = dashboardService;
        this.usersService = usersService;
        this.reportsService = reportsService;
        this.feedbackService = feedbackService;
    }
    // ════════════════════════════════════════════════════════════
    // DASHBOARD
    // ════════════════════════════════════════════════════════════
    /**
     * GET /admin/dashboard
     * Tổng quan: số user, doanh thu, feedback chờ xử lý...
     */
    getDashboard() {
        return this.dashboardService.getDashboard();
    }
    // ════════════════════════════════════════════════════════════
    // QUẢN LÝ NGƯỜI DÙNG
    // ════════════════════════════════════════════════════════════
    /**
     * GET /admin/users?plan=PREMIUM&search=nguyen&page=1&limit=20
     */
    getUsers(query) {
        return this.usersService.getUsers(query);
    }
    /**
     * PATCH /admin/users/:id/plan
     * Admin cập nhật gói của user (có thể tặng hoặc hạ xuống FREE)
     */
    updateUserPlan(id, body) {
        return this.usersService.updateUserPlan(id, body.plan);
    }
    // ════════════════════════════════════════════════════════════
    // BÁO CÁO NGƯỜI DÙNG MỚI
    // ════════════════════════════════════════════════════════════
    /**
     * GET /admin/reports/users?from=2026-01-01&to=2026-03-31&groupBy=day
     */
    getNewUsersReport(query) {
        return this.reportsService.getNewUsersReport(query);
    }
    // ════════════════════════════════════════════════════════════
    // BÁO CÁO DOANH THU
    // ════════════════════════════════════════════════════════════
    /**
     * GET /admin/reports/revenue?from=2026-01-01&to=2026-03-31&groupBy=month
     */
    getRevenueReport(query) {
        return this.reportsService.getRevenueReport(query);
    }
    // ════════════════════════════════════════════════════════════
    // TIME-SERIES CHO BIỂU ĐỒ DASHBOARD (Reports.tsx)
    // ════════════════════════════════════════════════════════════
    /**
     * GET /admin/reports/revenue-series?days=7
     * Doanh thu theo ngày (breakdown PREMIUM/VIP) cho biểu đồ cột.
     */
    getRevenueSeries(query) {
        return this.reportsService.getRevenueSeries(query.days);
    }
    /**
     * GET /admin/reports/usage-series?days=7
     * Lượt quét ảnh + lượt chat AI theo ngày cho biểu đồ vùng.
     */
    getUsageSeries(query) {
        return this.reportsService.getUsageSeries(query.days);
    }
    // ════════════════════════════════════════════════════════════
    // SO SÁNH 2 THÁNG
    // ════════════════════════════════════════════════════════════
    /**
     * GET /admin/reports/compare?month1=2026-01-01&month2=2026-02-01
     */
    compareMonths(query) {
        return this.reportsService.compareMonths(query.month1, query.month2);
    }
    // ════════════════════════════════════════════════════════════
    // XUẤT FILE BÁO CÁO CSV
    // ════════════════════════════════════════════════════════════
    /**
     * GET /admin/export/revenue?from=2026-01-01&to=2026-03-31
     * Trả về file CSV doanh thu để admin tải về
     */
    async exportRevenueCsv(from, to, res) {
        const csv = await this.reportsService.exportRevenueReportCsv(from, to);
        const filename = `revenue_${from}_to_${to}.csv`;
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        // BOM để Excel mở file UTF-8 không bị lỗi tiếng Việt
        res.send('\uFEFF' + csv);
    }
    /**
     * GET /admin/export/users?from=2026-01-01&to=2026-03-31
     * Trả về file CSV danh sách user mới đăng ký
     */
    async exportUsersCsv(from, to, res) {
        const csv = await this.reportsService.exportUsersReportCsv(from, to);
        const filename = `users_${from}_to_${to}.csv`;
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.send('\uFEFF' + csv);
    }
    // ════════════════════════════════════════════════════════════
    // FEEDBACK
    // ════════════════════════════════════════════════════════════
    /**
     * POST /feedback
     * Người dùng thường gửi feedback (chỉ cần đăng nhập, không cần ADMIN)
     */
    submitFeedback(req, body) {
        return this.feedbackService.submitFeedback(req.user.userId, body);
    }
    /**
     * GET /admin/feedbacks?status=PENDING&page=1
     * Admin xem danh sách feedback
     */
    getFeedbacks(status, page = 1, limit = 20) {
        return this.feedbackService.getFeedbacks(status, +page, +limit);
    }
    /**
     * POST /admin/feedbacks/:id/reply
     * Admin trả lời feedback của user
     */
    replyFeedback(id, req, body) {
        return this.feedbackService.replyFeedback(id, req.user.userId, body.reply);
    }
    /**
     * GET /feedback
     * Người dùng xem lại lịch sử các phản hồi của chính mình
     */
    getUserFeedbacks(req, page = 1, limit = 20) {
        // Lấy userId từ token đăng nhập để tìm đúng phản hồi của người đó
        return this.feedbackService.getUserFeedbacks(req.user.userId, +page, +limit);
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/dashboard'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/users'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof admin_user_dto_1.GetUsersQueryDto !== "undefined" && admin_user_dto_1.GetUsersQueryDto) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getUsers", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.Patch)('admin/users/:id/plan'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_f = typeof admin_user_dto_1.UpdateUserPlanDto !== "undefined" && admin_user_dto_1.UpdateUserPlanDto) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updateUserPlan", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/reports/users'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof get_report_dto_1.GetReportDto !== "undefined" && get_report_dto_1.GetReportDto) === "function" ? _g : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getNewUsersReport", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/reports/revenue'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof get_report_dto_1.GetReportDto !== "undefined" && get_report_dto_1.GetReportDto) === "function" ? _h : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getRevenueReport", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/reports/revenue-series'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_j = typeof get_report_dto_1.SeriesQueryDto !== "undefined" && get_report_dto_1.SeriesQueryDto) === "function" ? _j : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getRevenueSeries", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/reports/usage-series'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_k = typeof get_report_dto_1.SeriesQueryDto !== "undefined" && get_report_dto_1.SeriesQueryDto) === "function" ? _k : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getUsageSeries", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/reports/compare'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_l = typeof get_report_dto_1.CompareMonthDto !== "undefined" && get_report_dto_1.CompareMonthDto) === "function" ? _l : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "compareMonths", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/export/revenue'),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "exportRevenueCsv", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/export/users'),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "exportUsersCsv", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.Post)('feedback'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_m = typeof admin_user_dto_1.SubmitFeedbackDto !== "undefined" && admin_user_dto_1.SubmitFeedbackDto) === "function" ? _m : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "submitFeedback", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.Get)('admin/feedbacks'),
    __param(0, (0, common_1.Query)('status')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getFeedbacks", null);
__decorate([
    (0, common_1.UseGuards)(...AdminGuards),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.Post)('admin/feedbacks/:id/reply'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, typeof (_o = typeof reply_feedback_dto_1.ReplyFeedbackDto !== "undefined" && reply_feedback_dto_1.ReplyFeedbackDto) === "function" ? _o : Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "replyFeedback", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('feedback'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getUserFeedbacks", null);
exports.AdminController = AdminController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof admin_dashboard_service_1.AdminDashboardService !== "undefined" && admin_dashboard_service_1.AdminDashboardService) === "function" ? _a : Object, typeof (_b = typeof admin_users_service_1.AdminUsersService !== "undefined" && admin_users_service_1.AdminUsersService) === "function" ? _b : Object, typeof (_c = typeof admin_reports_service_1.AdminReportsService !== "undefined" && admin_reports_service_1.AdminReportsService) === "function" ? _c : Object, typeof (_d = typeof admin_feedback_service_1.AdminFeedbackService !== "undefined" && admin_feedback_service_1.AdminFeedbackService) === "function" ? _d : Object])
], AdminController);
