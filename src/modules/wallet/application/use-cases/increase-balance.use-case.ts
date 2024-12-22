import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { WalletRepository } from '../../domain/repository/wallet.repository';

@Injectable()
export class IncreaseBalanceUseCase {
  constructor(
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
  ) {}

  async execute(id: string, amount: number) {
    const wallet = await this.walletRepository.findById(id);
    if (!wallet) {
      throw new NotFoundException(`Wallet with ID ${id} not found`);
    }

    wallet.balance += amount;
    return this.walletRepository.update(wallet, amount);
  }
}
