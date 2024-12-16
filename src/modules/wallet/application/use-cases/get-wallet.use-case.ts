import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { WalletRepository } from '../../domain/repository/wallet.repository';

@Injectable()
export class GetWalletUseCase {
  constructor(
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
  ) {}

  async execute(id: string) {
    const wallet = await this.walletRepository.findById(id);
    if (!wallet) {
      throw new NotFoundException(`Wallet with ID ${id} not found`);
    }
    return wallet;
  }
}
