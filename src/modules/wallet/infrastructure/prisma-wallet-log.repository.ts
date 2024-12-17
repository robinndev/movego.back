import { PrismaService } from 'src/modules/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { WalletLogRepository } from '../domain/repository/wallet-log.repository';
import { WalletLog } from '../domain/entity/wallet-log.entity';
import { OperationType } from '@prisma/client';

@Injectable()
export class PrismaWalletLogRepository implements WalletLogRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(log: WalletLog): Promise<void> {
    await this.prisma.walletTransaction.create({
      data: {
        id: log.id,
        wallet_id: log.walletId,
        type: log.type as OperationType,
        operation: log.operation,
        amount: log.amount,
        timestamp: log.timestamp,
        details: log.details,
      },
    });
  }

  async findByWalletId(walletId: string): Promise<WalletLog[]> {
    const logs = await this.prisma.walletTransaction.findMany({
      where: { wallet_id: walletId },
      orderBy: { timestamp: 'desc' },
    });

    return logs.map(
      (log) =>
        new WalletLog(
          log.wallet_id,
          log.type,
          log.operation,
          log.amount,
          log.timestamp,
          log.category,
          log.details,
        ),
    );
  }
}
