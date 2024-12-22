import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PrismaWalletRepository } from './infrastructure/prisma-wallet.repository';
import { GetWalletUseCase } from './application/use-cases/get-wallet.use-case';
import { WalletController } from './presentation/wallet.controller';
import { UserModule } from '../user/user.module';
import { GetWalletsByUserIdUseCase } from './application/use-cases/get-wallets-by-user-id.use-case';
import { IncreaseBalanceUseCase } from './application/use-cases/increase-balance.use-case';
import { DecreaseBalanceUseCase } from './application/use-cases/decrease-balance.use-case';
import { TransferBalanceUseCase } from './application/use-cases/transfer-balance.use-case';
import { LogWalletOperationUseCase } from './application/use-cases/log-wallet-operation.use-case';
import { PrismaWalletLogRepository } from './infrastructure/prisma-wallet-log.repository';
import { GetWalletAnalyticsUseCase } from './application/use-cases/get-wallet-analytics.use-case';
import { GetUserWalletsWithIncomeExpensesUseCase } from './application/use-cases/get-user-wallets-with-income-expenses.use-case';
@Module({
  imports: [PrismaModule, UserModule],
  controllers: [WalletController],
  providers: [
    {
      provide: 'WalletRepository',
      useClass: PrismaWalletRepository,
    },
    {
      provide: 'WalletLogRepository',
      useClass: PrismaWalletLogRepository,
    },
    PrismaWalletLogRepository,
    GetWalletUseCase,
    GetWalletsByUserIdUseCase,
    IncreaseBalanceUseCase,
    DecreaseBalanceUseCase,
    TransferBalanceUseCase,
    LogWalletOperationUseCase,
    GetWalletAnalyticsUseCase,
    GetUserWalletsWithIncomeExpensesUseCase,
  ],
  exports: ['WalletRepository', 'WalletLogRepository'],
})
export class WalletModule {}
