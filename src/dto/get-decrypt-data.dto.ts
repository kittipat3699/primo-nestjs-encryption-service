import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetDecryptDataDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  data1!: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  data2!: string;
}
