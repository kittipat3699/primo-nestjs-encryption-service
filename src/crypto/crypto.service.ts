import { Injectable, InternalServerErrorException } from '@nestjs/common';
import {
  constants,
  createCipheriv,
  createDecipheriv,
  privateEncrypt,
  publicDecrypt,
  randomBytes,
} from 'crypto';
import { DecryptResponseData, EncryptResponseData } from './crypto.types';

@Injectable()
export class CryptoService {
  private readonly publicKey: string;
  private readonly privateKey: string;

  constructor() {
    this.publicKey = this.normalizeKey(process.env.RSA_PUBLIC_KEY);
    this.privateKey = this.normalizeKey(process.env.RSA_PRIVATE_KEY);

    if (!this.publicKey || !this.privateKey) {
      throw new InternalServerErrorException(
        'RSA_PUBLIC_KEY and RSA_PRIVATE_KEY must be configured',
      );
    }
  }

  encryptPayload(payload: string): EncryptResponseData {
    const key = randomBytes(32);
    const iv = randomBytes(16);

    const cipher = createCipheriv('aes-256-cbc', key, iv);
    const encryptedPayload = Buffer.concat([
      cipher.update(payload, 'utf8'),
      cipher.final(),
    ]).toString('base64');

    const encryptedKey = privateEncrypt(
      {
        key: this.privateKey,
        padding: constants.RSA_PKCS1_PADDING,
      },
      Buffer.from(
        JSON.stringify({
          key: key.toString('base64'),
          iv: iv.toString('base64'),
        }),
        'utf8',
      ),
    ).toString('base64');

    return {
      data1: encryptedKey,
      data2: encryptedPayload,
    };
  }

  decryptPayload(data1: string, data2: string): DecryptResponseData {
    const keyPackage = JSON.parse(
      publicDecrypt(
        {
          key: this.publicKey,
          padding: constants.RSA_PKCS1_PADDING,
        },
        Buffer.from(data1, 'base64'),
      ).toString('utf8'),
    ) as { key: string; iv: string };

    const decipher = createDecipheriv(
      'aes-256-cbc',
      Buffer.from(keyPackage.key, 'base64'),
      Buffer.from(keyPackage.iv, 'base64'),
    );

    const payload = Buffer.concat([
      decipher.update(Buffer.from(data2, 'base64')),
      decipher.final(),
    ]).toString('utf8');

    return { payload };
  }

  private normalizeKey(value?: string): string {
    return (value ?? '').replace(/\\n/g, '\n').trim();
  }
}
