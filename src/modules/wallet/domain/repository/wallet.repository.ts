import { Wallet } from '../entity/wallet.entity';

export interface WalletRepository {
  create({ user_name }: { user_name: string }): Promise<Wallet>;
  findById(id: string): Promise<Wallet | null>;
  findByUserId(userId: string): Promise<Wallet[]>;
  update(wallet: Wallet): Promise<Wallet>;
  transferBalance(
    fromWalletId: string,
    toWalletId: string,
    amount: number,
  ): Promise<void>;
}
