import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Profile } from '../domain/entity/user.entity';
import { UserRepository } from '../domain/repository/user.repository';

@Injectable()
export class GetUserByIdUseCase {
  constructor(
    @Inject('UserRepository')
    private readonly userRepository: UserRepository,
  ) {}

  async execute(id: string): Promise<Profile> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }
}
