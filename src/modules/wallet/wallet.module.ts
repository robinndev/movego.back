import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PrismaWalletRepository } from './infrastructure/prisma-wallet.repository';

@Module({
  imports: [PrismaModule],
  controllers: [],
  providers: [
    {
      provide: 'WalletRepository',
      useClass: PrismaWalletRepository,
    },
  ],
})
export class WalletModule {}
