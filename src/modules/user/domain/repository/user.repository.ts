import { Profile } from '../entity/user.entity';

export interface UserRepository {
  create(profile: Profile): Promise<Profile>;
  findById(id: string): Promise<Profile | null>;
  findByEmail(email: string): Promise<Profile | null>;
  addWalletToUser(userId: string, walletId: string): Promise<void>;
}
