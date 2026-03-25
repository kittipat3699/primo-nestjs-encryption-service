import { DecryptResponseData, EncryptResponseData } from './crypto.types';
export declare class CryptoService {
    private readonly publicKey;
    private readonly privateKey;
    constructor();
    encryptPayload(payload: string): EncryptResponseData;
    decryptPayload(data1: string, data2: string): DecryptResponseData;
    private normalizeKey;
}
