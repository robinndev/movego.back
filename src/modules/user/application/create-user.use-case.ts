import { Inject } from '@nestjs/common';
import { Profile } from '../domain/entity/user.entity';
import { UserRepository } from '../domain/repository/user.repository';
import { CreateUserDto } from './dto/create-user.dto';

export class CreateUserUseCase {
  constructor(
    @Inject('UserRepository')
    private readonly userRepository: UserRepository,
  ) {}

  async execute(dto: CreateUserDto): Promise<Profile> {
    const profile = new Profile(
      dto.id,
      dto.name,
      dto.email,
      dto.nickname,
      dto.status_id,
      dto.bio,
      dto.photo,
    );

    return await this.userRepository.create(profile);
  }
}
