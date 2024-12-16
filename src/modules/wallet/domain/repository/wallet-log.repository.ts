import { WalletLog } from '../entity/wallet-log.entity';

export interface WalletLogRepository {
  create(log: WalletLog): Promise<void>;
}
