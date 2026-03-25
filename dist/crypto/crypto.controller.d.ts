import { ApiResponseDto } from '../common/api-response';
import { GetDecryptDataDto } from '../dto/get-decrypt-data.dto';
import { GetEncryptDataDto } from '../dto/get-encrypt-data.dto';
import { CryptoService } from './crypto.service';
import { DecryptResponseData, EncryptResponseData } from './crypto.types';
export declare class CryptoController {
    private readonly cryptoService;
    constructor(cryptoService: CryptoService);
    getEncryptData(body: GetEncryptDataDto): ApiResponseDto<EncryptResponseData>;
    getDecryptData(body: GetDecryptDataDto): ApiResponseDto<DecryptResponseData>;
}
