import { Wallet } from '../entity/wallet.entity';

export interface WalletRepository {
  create(): Promise<Wallet>;
}
