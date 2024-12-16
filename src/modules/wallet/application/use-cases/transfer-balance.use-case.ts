import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { WalletRepository } from '../../domain/repository/wallet.repository';
import { UserRepository } from 'src/modules/user/domain/repository/user.repository';

@Injectable()
export class TransferBalanceUseCase {
  constructor(
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
    @Inject('UserRepository')
    private readonly userRepository: UserRepository,
  ) {}

  async execute(from_wallet_id: string, to_user_email: string, amount: number) {
    const fromWallet = await this.walletRepository.findById(from_wallet_id);

    if (!fromWallet) {
      throw new NotFoundException(
        `Wallet with hash ${from_wallet_id} not found`,
      );
    }
    if (fromWallet.balance < amount) {
      throw new BadRequestException(
        `Insufficient balance in wallet with hash ${from_wallet_id}`,
      );
    }

    const toWallet = await this.walletRepository.findById(to_user_email);

    if (!toWallet) {
      throw new NotFoundException(
        `Wallet for user with email ${to_user_email} not found`,
      );
    }

    await this.walletRepository.transferBalance(
      from_wallet_id,
      to_user_email,
      amount,
    );

    return { from_wallet_id, toWallet: to_user_email };
  }
}
