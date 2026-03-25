import { Test } from '@nestjs/testing';
import { generateKeyPairSync } from 'crypto';
import { AppModule } from './app.module';
import { CryptoController } from './crypto/crypto.controller';
import { CryptoService } from './crypto/crypto.service';

describe('AppModule', () => {
  beforeEach(() => {
    const { publicKey, privateKey } = generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });
    process.env.RSA_PUBLIC_KEY = publicKey;
    process.env.RSA_PRIVATE_KEY = privateKey;
  });

  it('compiles module with expected controller and provider', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    expect(moduleRef.get(CryptoController)).toBeInstanceOf(CryptoController);
    expect(moduleRef.get(CryptoService)).toBeInstanceOf(CryptoService);
  });
});
