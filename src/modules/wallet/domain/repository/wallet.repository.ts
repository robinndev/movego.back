import { Wallet } from '../entity/wallet.entity';

export interface WalletRepository {
  create({ user_name }: { user_name: string }): Promise<Wallet>;
  findById(id: string): Promise<Wallet | null>;
  findByUserId(userId: string): Promise<Wallet[]>;
  findByHash(hash: string): Promise<Wallet | null>;
  update(wallet: Wallet, amount: number): Promise<Wallet>;
  transferBalance(
    fromWalletId: string,
    toWalletId: string,
    amount: number,
    category?: string,
  ): Promise<void>;
}
