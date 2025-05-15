import { Injectable, Inject } from '@nestjs/common';
import {
  GuacamoleRepository,
  GUACAMOLE_REPOSITORY,
} from '../../domain/repository/guacamole.repository';

@Injectable()
export class ListMachinesUseCase {
  constructor(
    @Inject(GUACAMOLE_REPOSITORY) private guacRepo: GuacamoleRepository,
  ) {}

  async execute() {
    return await this.guacRepo.listMachines();
  }
}
