import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { WalletRepository } from '../../domain/repository/wallet.repository';

@Injectable()
export class TransferBalanceUseCase {
  constructor(
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
  ) {}

  async execute(
    from_wallet_hash: string,
    to_wallet_hash: string,
    amount: number,
    category?: string,
  ) {
    const fromWallet = await this.walletRepository.findByHash(from_wallet_hash);

    if (!fromWallet) {
      throw new NotFoundException(
        `Wallet with hash ${from_wallet_hash} not found`,
      );
    }
    if (fromWallet.balance < amount) {
      throw new BadRequestException(
        `Insufficient balance in wallet with hash ${from_wallet_hash}`,
      );
    }

    const toWallet = await this.walletRepository.findByHash(to_wallet_hash);

    if (!toWallet) {
      throw new NotFoundException(
        `Wallet for user with email ${to_wallet_hash} not found`,
      );
    }

    await this.walletRepository.transferBalance(
      from_wallet_hash,
      to_wallet_hash,
      amount,
      category,
    );

    return { from_wallet_hash, to_wallet_hash };
  }
}
