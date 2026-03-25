import { generateKeyPairSync } from 'crypto';
import { CryptoService } from './crypto.service';

describe('CryptoService', () => {
  let service: CryptoService;

  beforeEach(() => {
    const { publicKey, privateKey } = generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });

    process.env.RSA_PUBLIC_KEY = publicKey;
    process.env.RSA_PRIVATE_KEY = privateKey;
    service = new CryptoService();
  });

  it('encrypts and decrypts payload successfully', () => {
    const payload = 'NestJS encryption service';

    const encrypted = service.encryptPayload(payload);
    const decrypted = service.decryptPayload(encrypted.data1, encrypted.data2);

    expect(encrypted.data1).toBeTruthy();
    expect(encrypted.data2).toBeTruthy();
    expect(decrypted.payload).toBe(payload);
  });
});
