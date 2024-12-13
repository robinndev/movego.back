import { Module } from '@nestjs/common';
import { UserController } from './presentation/user.controller';
import { PrismaUserRepository } from './infrastructure/prisma-user.repository';
import { CreateUserUseCase } from './application/create-user.use-case';
import { GetUserByIdUseCase } from './application/get-user.user-case';
import { PrismaModule } from '../prisma/prisma.module';
import { VerifyUserUseCase } from './application/verify-user.user-case';
import { PrismaWalletRepository } from '../wallet/infrastructure/prisma-wallet.repository';

@Module({
  imports: [PrismaModule],
  controllers: [UserController],
  providers: [
    {
      provide: 'UserRepository',
      useClass: PrismaUserRepository,
    },
    {
      provide: 'WalletRepository',
      useClass: PrismaWalletRepository,
    },
    GetUserByIdUseCase,
    CreateUserUseCase,
    VerifyUserUseCase,
  ],
  exports: ['UserRepository', 'WalletRepository'],
})
export class UserModule {}
