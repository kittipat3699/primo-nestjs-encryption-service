import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CryptoController } from './crypto/crypto.controller';
import { CryptoService } from './crypto/crypto.service';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  controllers: [CryptoController],
  providers: [CryptoService],
})
export class AppModule {}
