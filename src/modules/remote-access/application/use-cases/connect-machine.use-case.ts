import { Inject, Injectable } from '@nestjs/common';
import {
  GUACAMOLE_REPOSITORY,
  GuacamoleRepository,
} from '../../domain/repository/guacamole.repository';

@Injectable()
export class ConnectMachineUseCase {
  constructor(
    @Inject(GUACAMOLE_REPOSITORY) private guacRepo: GuacamoleRepository,
  ) {}

  async execute(machineId: string) {
    return await this.guacRepo.connectToMachine(machineId);
  }
}
