import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { WalletRepository } from '../../domain/repository/wallet.repository';

@Injectable()
export class DecreaseBalanceUseCase {
  constructor(
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
  ) {}

  async execute(id: string, amount: number) {
    const wallet = await this.walletRepository.findById(id);
    if (!wallet) {
      throw new NotFoundException(`Wallet with ID ${id} not found`);
    }
    if (wallet.balance < amount) {
      throw new BadRequestException(
        `Insufficient balance in wallet with ID ${id}`,
      );
    }
    wallet.balance -= amount;
    return this.walletRepository.update(wallet, amount);
  }
}
