import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { WalletRepository } from '../../domain/repository/wallet.repository';

@Injectable()
export class GetWalletsByUserIdUseCase {
  constructor(
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
  ) {}

  async execute(userId: string) {
    const wallets = await this.walletRepository.findByUserId(userId);
    if (wallets.length === 0) {
      throw new NotFoundException(
        `No wallets found for user with ID ${userId}`,
      );
    }
    return wallets;
  }
}
