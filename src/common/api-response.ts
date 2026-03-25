import { ApiProperty } from '@nestjs/swagger';

export class EncryptDataResultDto {
  @ApiProperty()
  data1!: string;

  @ApiProperty()
  data2!: string;
}

export class DecryptDataResultDto {
  @ApiProperty()
  payload!: string;
}

export class ApiResponseDto<TData> {
  @ApiProperty()
  successful!: boolean;

  @ApiProperty({ example: '' })
  error_code!: string;

  data!: TData | null;
}
