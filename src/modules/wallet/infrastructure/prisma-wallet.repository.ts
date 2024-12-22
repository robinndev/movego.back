import { PrismaService } from 'src/modules/prisma/prisma.service';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Wallet } from '../domain/entity/wallet.entity';
import { WalletRepository } from '../domain/repository/wallet.repository';
import { LogWalletOperationUseCase } from '../application/use-cases/log-wallet-operation.use-case';

@Injectable()
export class PrismaWalletRepository implements WalletRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logWalletOperationUseCase: LogWalletOperationUseCase,
  ) {}

  async create({ user_name }: { user_name: string }): Promise<Wallet> {
    const createdWallet = await this.prisma.wallet.create({
      data: {
        name: user_name,
        balance: 0,
      },
    });

    const test = await this.logWalletOperationUseCase.execute({
      walletId: createdWallet.id,
      type: 'RECEIPT',
      operation: 'Created',
      amount: 0,
      details: 'Initial balance set to 0',
    });

    console.log(test);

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
    return new Wallet(wallet.balance, wallet.hash, wallet.name, wallet.id);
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
          userWallet.wallet.id,
        ),
    );
  }

  async update(wallet: Wallet, amount: number): Promise<Wallet> {
    const updatedWallet = await this.prisma.wallet.update({
      where: { id: wallet.id },
      data: {
        balance: wallet.balance,
      },
    });

    await this.logWalletOperationUseCase.execute({
      walletId: updatedWallet.id,
      type: 'PURCHASE',
      operation: 'ZCoins Purchase',
      amount: amount,
      details: 'Compra de ZCoins',
    });

    return new Wallet(
      updatedWallet.balance,
      updatedWallet.hash,
      updatedWallet.name,
      updatedWallet.id,
    );
  }

  async findByHash(hash: string): Promise<Wallet | null> {
    const wallet = await this.prisma.wallet.findUnique({ where: { hash } });
    if (!wallet) return null;
    return new Wallet(wallet.balance, wallet.hash, wallet.name, wallet.id);
  }

  async transferBalance(
    from_wallet_hash: string,
    to_wallet_hash: string,
    amount: number,
    category?: string,
  ): Promise<void> {
    const fromWallet = await this.prisma.wallet.findUnique({
      where: { hash: from_wallet_hash },
    });
    if (!fromWallet) {
      throw new NotFoundException(
        `Wallet with ID ${from_wallet_hash} not found`,
      );
    }
    if (fromWallet.balance < amount) {
      throw new BadRequestException(
        `Insufficient balance in wallet with ID ${from_wallet_hash}`,
      );
    }

    const toWallet = await this.prisma.wallet.findUnique({
      where: { hash: to_wallet_hash },
    });
    if (!toWallet) {
      throw new NotFoundException(`Wallet with ID ${to_wallet_hash} not found`);
    }

    await this.prisma.$transaction([
      this.prisma.wallet.update({
        where: { hash: from_wallet_hash },
        data: { balance: { decrement: amount } },
      }),
      this.prisma.wallet.update({
        where: { hash: to_wallet_hash },
        data: { balance: { increment: amount } },
      }),
    ]);

    await this.logWalletOperationUseCase.execute({
      walletId: fromWallet.id,
      type: 'TRANSFER',
      operation: 'Transferred',
      category: category || '',
      amount: -amount,
      details: `Transferred ${amount} to wallet with ID ${toWallet.id}`,
    });

    await this.logWalletOperationUseCase.execute({
      walletId: toWallet.id,
      type: 'RECEIPT',
      operation: 'Received',
      category: category || '',
      amount: amount,
      details: `Received ${amount} from wallet with ID ${fromWallet.id}`,
    });
  }
}
