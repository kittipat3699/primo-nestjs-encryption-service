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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CryptoController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_response_1 = require("../common/api-response");
const get_decrypt_data_dto_1 = require("../dto/get-decrypt-data.dto");
const get_encrypt_data_dto_1 = require("../dto/get-encrypt-data.dto");
const crypto_service_1 = require("./crypto.service");
let CryptoController = class CryptoController {
    constructor(cryptoService) {
        this.cryptoService = cryptoService;
    }
    getEncryptData(body) {
        return {
            successful: true,
            error_code: '',
            data: this.cryptoService.encryptPayload(body.payload),
        };
    }
    getDecryptData(body) {
        return {
            successful: true,
            error_code: '',
            data: this.cryptoService.decryptPayload(body.data1, body.data2),
        };
    }
};
exports.CryptoController = CryptoController;
__decorate([
    (0, common_1.Post)('get-encrypt-data'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Encrypt payload into data1 and data2' }),
    (0, swagger_1.ApiBody)({ type: get_encrypt_data_dto_1.GetEncryptDataDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Successful encryption response',
        schema: {
            example: {
                successful: true,
                error_code: '',
                data: {
                    data1: 'base64-rsa-value',
                    data2: 'base64-aes-value',
                },
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_encrypt_data_dto_1.GetEncryptDataDto]),
    __metadata("design:returntype", api_response_1.ApiResponseDto)
], CryptoController.prototype, "getEncryptData", null);
__decorate([
    (0, common_1.Post)('get-decrypt-data'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Decrypt data1 and data2 back to payload' }),
    (0, swagger_1.ApiBody)({ type: get_decrypt_data_dto_1.GetDecryptDataDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Successful decryption response',
        schema: {
            example: {
                successful: true,
                error_code: '',
                data: {
                    payload: 'hello world',
                },
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_decrypt_data_dto_1.GetDecryptDataDto]),
    __metadata("design:returntype", api_response_1.ApiResponseDto)
], CryptoController.prototype, "getDecryptData", null);
exports.CryptoController = CryptoController = __decorate([
    (0, swagger_1.ApiTags)('crypto'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [crypto_service_1.CryptoService])
], CryptoController);
//# sourceMappingURL=crypto.controller.js.map