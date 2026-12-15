"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vi = void 0;
/**
 * Từ điển tiếng Việt — đây là NGUỒN SỰ THẬT về cấu trúc key.
 * Kiểu `Dictionary` được suy ra từ chính object này, nên mọi ngôn ngữ khác
 * bắt buộc phải có đủ key, thiếu là lỗi biên dịch.
 */
const common_1 = require("./common");
const nav_1 = require("./nav");
const auth_1 = require("./auth");
const landing_1 = require("./landing");
const scan_1 = require("./scan");
const encyclopedia_1 = require("./encyclopedia");
const weather_1 = require("./weather");
const shop_1 = require("./shop");
const my_garden_1 = require("./my-garden");
const community_1 = require("./community");
const profile_1 = require("./profile");
const admin_1 = require("./admin");
const feedback_1 = require("./feedback");
const billing_1 = require("./billing");
const static_pages_1 = require("./static-pages");
const settings_1 = require("./settings");
const home_1 = require("./home");
const notifications_1 = require("./notifications");
const guides_1 = require("./guides");
exports.vi = {
    tips: guides_1.tips,
    onboarding: guides_1.onboarding,
    notifications: notifications_1.notifications,
    settings: settings_1.settings,
    home: home_1.home,
    admin: admin_1.admin,
    feedback: feedback_1.feedback,
    billing: billing_1.billing,
    privacy: static_pages_1.privacy,
    terms: static_pages_1.terms,
    about: static_pages_1.about,
    weather: weather_1.weather,
    shop: shop_1.shop,
    myGarden: my_garden_1.myGarden,
    community: community_1.community,
    profile: profile_1.profile,
    common: common_1.common,
    nav: nav_1.nav,
    footer: nav_1.footer,
    auth: auth_1.auth,
    landing: landing_1.landing,
    scan: scan_1.scan,
    encyclopedia: encyclopedia_1.encyclopedia,
};
