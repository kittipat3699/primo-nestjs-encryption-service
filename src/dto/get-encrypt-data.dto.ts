import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class GetEncryptDataDto {
  @ApiProperty({ minLength: 0, maxLength: 2000, example: 'hello world' })
  @IsString()
  @Length(0, 2000)
  payload!: string;
}
