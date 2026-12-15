"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const mongoose_1 = require("@nestjs/mongoose");
const users_service_1 = require("./users.service");
const database_1 = require("@agri-scan/database");
describe('UsersService', () => {
    let service;
    beforeEach(async () => {
        const modelMock = {}; // Mongoose model mock — đủ để DI resolve
        const module = await testing_1.Test.createTestingModule({
            providers: [
                users_service_1.UsersService,
                { provide: (0, mongoose_1.getModelToken)(database_1.User.name), useValue: modelMock },
                { provide: (0, mongoose_1.getModelToken)(database_1.Payment.name), useValue: modelMock },
            ],
        }).compile();
        service = module.get(users_service_1.UsersService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
