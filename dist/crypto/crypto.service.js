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
exports.CryptoService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let CryptoService = class CryptoService {
    constructor() {
        this.publicKey = this.normalizeKey(process.env.RSA_PUBLIC_KEY);
        this.privateKey = this.normalizeKey(process.env.RSA_PRIVATE_KEY);
        if (!this.publicKey || !this.privateKey) {
            throw new common_1.InternalServerErrorException('RSA_PUBLIC_KEY and RSA_PRIVATE_KEY must be configured');
        }
    }
    encryptPayload(payload) {
        const key = (0, crypto_1.randomBytes)(32);
        const iv = (0, crypto_1.randomBytes)(16);
        const cipher = (0, crypto_1.createCipheriv)('aes-256-cbc', key, iv);
        const encryptedPayload = Buffer.concat([
            cipher.update(payload, 'utf8'),
            cipher.final(),
        ]).toString('base64');
        const encryptedKey = (0, crypto_1.privateEncrypt)({
            key: this.privateKey,
            padding: crypto_1.constants.RSA_PKCS1_PADDING,
        }, Buffer.from(JSON.stringify({
            key: key.toString('base64'),
            iv: iv.toString('base64'),
        }), 'utf8')).toString('base64');
        return {
            data1: encryptedKey,
            data2: encryptedPayload,
        };
    }
    decryptPayload(data1, data2) {
        const keyPackage = JSON.parse((0, crypto_1.publicDecrypt)({
            key: this.publicKey,
            padding: crypto_1.constants.RSA_PKCS1_PADDING,
        }, Buffer.from(data1, 'base64')).toString('utf8'));
        const decipher = (0, crypto_1.createDecipheriv)('aes-256-cbc', Buffer.from(keyPackage.key, 'base64'), Buffer.from(keyPackage.iv, 'base64'));
        const payload = Buffer.concat([
            decipher.update(Buffer.from(data2, 'base64')),
            decipher.final(),
        ]).toString('utf8');
        return { payload };
    }
    normalizeKey(value) {
        return (value ?? '').replace(/\\n/g, '\n').trim();
    }
};
exports.CryptoService = CryptoService;
exports.CryptoService = CryptoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], CryptoService);
//# sourceMappingURL=crypto.service.js.map