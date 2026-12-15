"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyGardenModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const my_garden_controller_1 = require("./my-garden.controller");
const my_garden_service_1 = require("./my-garden.service");
const Weather_module_1 = require("../weather/Weather.module");
const database_1 = require("@agri-scan/database");
let MyGardenModule = class MyGardenModule {
};
exports.MyGardenModule = MyGardenModule;
exports.MyGardenModule = MyGardenModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: database_1.MyGarden.name, schema: database_1.MyGardenSchema },
                { name: database_1.User.name, schema: database_1.UserSchema },
            ]),
            Weather_module_1.WeatherModule,
        ],
        controllers: [my_garden_controller_1.MyGardenController],
        providers: [my_garden_service_1.MyGardenService],
        exports: [my_garden_service_1.MyGardenService],
    })
], MyGardenModule);
