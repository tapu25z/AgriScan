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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegisterDto = void 0;
const class_validator_1 = require("class-validator");
class RegisterDto {
    // 1. Validate Họ và tên
    fullName;
    // 2. Validate Email
    email;
    // 3. Validate Mật khẩu
    password;
}
exports.RegisterDto = RegisterDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Họ và tên không được để trống.' }),
    (0, class_validator_1.IsString)({ message: 'Họ và tên phải là chuỗi ký tự.' }),
    (0, class_validator_1.MinLength)(2, { message: 'Họ và tên phải có ít nhất 2 ký tự.' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Họ và tên không được vượt quá 50 ký tự.' }),
    (0, class_validator_1.Matches)(/^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềếểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỮỰỲỴÝỶỸửữựỳỵỷỹ\s]+$/, {
        message: 'Họ và tên chỉ được chứa chữ cái và khoảng trắng, không chứa số hoặc ký tự đặc biệt.',
    }),
    __metadata("design:type", String)
], RegisterDto.prototype, "fullName", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Email không được để trống.' }),
    (0, class_validator_1.IsString)({ message: 'Email phải là chuỗi ký tự.' }),
    (0, class_validator_1.IsEmail)({}, { message: 'Email không đúng định dạng (ví dụ: ten@domain.com).' }),
    __metadata("design:type", String)
], RegisterDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Mật khẩu không được để trống.' }),
    (0, class_validator_1.IsString)({ message: 'Mật khẩu phải là chuỗi ký tự.' })
    // IsStrongPassword hỗ trợ check cực chuẩn 4 yếu tố: hoa, thường, số, ký tự đặc biệt
    ,
    (0, class_validator_1.IsStrongPassword)({
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
    }, {
        message: 'Mật khẩu phải từ 8 ký tự trở lên, bao gồm ít nhất 1 chữ hoa, 1 chữ thường, 1 chữ số và 1 ký tự đặc biệt.',
    }),
    __metadata("design:type", String)
], RegisterDto.prototype, "password", void 0);
