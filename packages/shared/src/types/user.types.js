"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthProvider = exports.SubscriptionPlan = exports.UserRole = void 0;
var UserRole;
(function (UserRole) {
    UserRole["FARMER"] = "FARMER";
    UserRole["EXPERT"] = "EXPERT";
    UserRole["ADMIN"] = "ADMIN";
})(UserRole || (exports.UserRole = UserRole = {}));
var SubscriptionPlan;
(function (SubscriptionPlan) {
    SubscriptionPlan["FREE"] = "FREE";
    SubscriptionPlan["PREMIUM"] = "PREMIUM";
    SubscriptionPlan["VIP"] = "VIP";
})(SubscriptionPlan || (exports.SubscriptionPlan = SubscriptionPlan = {}));
var AuthProvider;
(function (AuthProvider) {
    AuthProvider["LOCAL"] = "local";
    AuthProvider["GOOGLE"] = "google";
    AuthProvider["FACEBOOK"] = "facebook";
})(AuthProvider || (exports.AuthProvider = AuthProvider = {}));
