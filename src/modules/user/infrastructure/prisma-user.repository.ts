import { PrismaService } from 'src/modules/prisma/prisma.service';
import { Profile } from '../domain/entity/user.entity';
import { UserRepository } from '../domain/repository/user.repository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(profile: Profile): Promise<Profile> {
    const createdProfile = await this.prisma.profile.create({
      data: {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        nickname: profile.nickname,
        bio: profile.bio,
        photo: profile.photo,
      },
    });

    return new Profile(
      createdProfile.id,
      createdProfile.name,
      createdProfile.email,
      createdProfile.nickname,
      createdProfile.status_id,
      createdProfile.bio,
      createdProfile.photo,
      createdProfile.created_at,
      createdProfile.updated_at,
    );
  }

  async findById(id: string): Promise<Profile | null> {
    const profile = await this.prisma.profile.findUnique({ where: { id } });
    if (!profile) return null;

    return new Profile(
      profile.id,
      profile.name,
      profile.email,
      profile.nickname,
      profile.status_id,
      profile.bio,
      profile.photo,
      profile.created_at,
      profile.updated_at,
    );
  }

  async findByEmail(email: string): Promise<Profile | null> {
    const profile = await this.prisma.profile.findUnique({ where: { email } });
    if (!profile) return null;

    return new Profile(
      profile.id,
      profile.name,
      profile.email,
      profile.nickname,
      profile.status_id,
      profile.bio,
      profile.photo,
      profile.created_at,
      profile.updated_at,
    );
  }

  async addWalletToUser(userId: string, walletId: string): Promise<void> {
    await this.prisma.userWallet.create({
      data: {
        user_id: userId,
        wallet_id: walletId,
      },
    });
  }
}
