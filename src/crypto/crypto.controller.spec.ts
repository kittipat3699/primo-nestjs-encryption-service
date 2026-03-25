import { Test } from '@nestjs/testing';
import { CryptoController } from './crypto.controller';
import { CryptoService } from './crypto.service';

describe('CryptoController', () => {
  let controller: CryptoController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [CryptoController],
      providers: [
        {
          provide: CryptoService,
          useValue: {
            encryptPayload: jest.fn().mockReturnValue({
              data1: 'encrypted-key',
              data2: 'encrypted-payload',
            }),
            decryptPayload: jest.fn().mockReturnValue({
              payload: 'hello world',
            }),
          },
        },
      ],
    }).compile();

    controller = moduleRef.get(CryptoController);
  });

  it('returns encryption response shape', () => {
    expect(controller.getEncryptData({ payload: 'hello world' })).toEqual({
      successful: true,
      error_code: '',
      data: {
        data1: 'encrypted-key',
        data2: 'encrypted-payload',
      },
    });
  });

  it('returns decryption response shape', () => {
    expect(
      controller.getDecryptData({ data1: 'encrypted-key', data2: 'encrypted-payload' }),
    ).toEqual({
      successful: true,
      error_code: '',
      data: {
        payload: 'hello world',
      },
    });
  });
});
