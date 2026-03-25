import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  ApiResponseDto
} from '../common/api-response';
import { GetDecryptDataDto } from '../dto/get-decrypt-data.dto';
import { GetEncryptDataDto } from '../dto/get-encrypt-data.dto';
import { CryptoService } from './crypto.service';
import { DecryptResponseData, EncryptResponseData } from './crypto.types';

@ApiTags('crypto')
@Controller()
export class CryptoController {
  constructor(private readonly cryptoService: CryptoService) {}

  @Post('get-encrypt-data')
  @HttpCode(200)
  @ApiOperation({ summary: 'Encrypt payload into data1 and data2' })
  @ApiBody({ type: GetEncryptDataDto })
  @ApiOkResponse({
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
  })
  getEncryptData(
    @Body() body: GetEncryptDataDto,
  ): ApiResponseDto<EncryptResponseData> {
    return {
      successful: true,
      error_code: '',
      data: this.cryptoService.encryptPayload(body.payload),
    };
  }

  @Post('get-decrypt-data')
  @HttpCode(200)
  @ApiOperation({ summary: 'Decrypt data1 and data2 back to payload' })
  @ApiBody({ type: GetDecryptDataDto })
  @ApiOkResponse({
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
  })
  getDecryptData(
    @Body() body: GetDecryptDataDto,
  ): ApiResponseDto<DecryptResponseData> {
    return {
      successful: true,
      error_code: '',
      data: this.cryptoService.decryptPayload(body.data1, body.data2),
    };
  }
}
