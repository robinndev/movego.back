import { Inject, Injectable } from '@nestjs/common';
import { WalletLogRepository } from '../../domain/repository/wallet-log.repository';
import { WalletLog } from '../../domain/entity/wallet-log.entity';

interface LogWalletOperationParams {
  walletId: string;
  type: string;
  operation: string;
  amount: number;
  category?: string;
  details?: string;
}

@Injectable()
export class LogWalletOperationUseCase {
  constructor(
    @Inject('WalletLogRepository')
    private readonly walletLogRepository: WalletLogRepository,
  ) {}

  async execute({
    walletId,
    type,
    operation,
    amount,
    category,
    details,
  }: LogWalletOperationParams): Promise<void> {
    const log = new WalletLog(
      walletId,
      type,
      operation,
      amount,
      new Date(),
      category,
      details,
    );
    await this.walletLogRepository.create(log);
  }
}
