import { PrismaService } from 'src/modules/prisma/prisma.service';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Wallet } from '../domain/entity/wallet.entity';
import { WalletRepository } from '../domain/repository/wallet.repository';

@Injectable()
export class PrismaWalletRepository implements WalletRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create({ user_name }: { user_name: string }): Promise<Wallet> {
    const createdWallet = await this.prisma.wallet.create({
      data: {
        name: user_name,
        balance: 0,
      },
    });

    return new Wallet(
      createdWallet.balance,
      createdWallet.hash,
      createdWallet.name,
      createdWallet.id,
    );
  }

  async findById(id: string): Promise<Wallet | null> {
    const wallet = await this.prisma.wallet.findUnique({ where: { id } });
    console.log(wallet);
    if (!wallet) return null;
    return new Wallet(wallet.balance, wallet.hash, wallet.name);
  }

  async findByUserId(userId: string): Promise<Wallet[]> {
    const userWallets = await this.prisma.userWallet.findMany({
      where: {
        user_id: userId,
      },
      include: {
        wallet: {
          include: {
            company_wallet: true,
          },
        },
      },
    });

    return userWallets.map(
      (userWallet) =>
        new Wallet(
          userWallet.wallet.balance,
          userWallet.wallet.hash,
          userWallet.wallet.name,
        ),
    );
  }

  async update(wallet: Wallet): Promise<Wallet> {
    const updatedWallet = await this.prisma.wallet.update({
      where: { id: wallet.id },
      data: {
        balance: wallet.balance,
      },
    });

    return new Wallet(
      updatedWallet.balance,
      updatedWallet.hash,
      updatedWallet.name,
    );
  }

  async transferBalance(
    fromWalletId: string,
    toWalletId: string,
    amount: number,
  ): Promise<void> {
    const fromWallet = await this.prisma.wallet.findUnique({
      where: { hash: fromWalletId },
    });
    if (!fromWallet) {
      throw new NotFoundException(`Wallet with ID ${fromWalletId} not found`);
    }
    if (fromWallet.balance < amount) {
      throw new BadRequestException(
        `Insufficient balance in wallet with ID ${fromWalletId}`,
      );
    }

    const toWallet = await this.prisma.wallet.findUnique({
      where: { hash: toWalletId },
    });
    if (!toWallet) {
      throw new NotFoundException(`Wallet with ID ${toWalletId} not found`);
    }

    await this.prisma.$transaction([
      this.prisma.wallet.update({
        where: { hash: fromWalletId },
        data: { balance: { decrement: amount } },
      }),
      this.prisma.wallet.update({
        where: { hash: toWalletId },
        data: { balance: { increment: amount } },
      }),
    ]);
  }
}
