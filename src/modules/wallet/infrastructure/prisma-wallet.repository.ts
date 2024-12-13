import { PrismaService } from 'src/modules/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { Wallet } from '../domain/entity/wallet.entity';
import { WalletRepository } from '../domain/repository/wallet.repository';

@Injectable()
export class PrismaWalletRepository implements WalletRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(): Promise<Wallet> {
    const createdWallet = await this.prisma.wallet.create({
      data: {
        balance: 0,
      },
    });

    return new Wallet(createdWallet.id, createdWallet.balance);
  }
}
