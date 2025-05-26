// src/modules/machines/application/use-cases/get-machine-status.usecase.ts

import { Inject, Injectable } from '@nestjs/common';
import {
  MACHINE_REPOSITORY,
  MachineRepository,
} from '../../domain/repository/machine.repository';
import { MachineStatusDTO } from '../dto/machine-status.dto';

@Injectable()
export class GetMachineStatusUseCase {
  constructor(
    @Inject(MACHINE_REPOSITORY) private machineRepository: MachineRepository,
  ) {}

  async execute(id: string): Promise<MachineStatusDTO> {
    const machine = await this.machineRepository.findById(id);

    if (!machine) {
      throw new Error(`Máquina com ID ${id} não encontrada`);
    }

    return {
      id: machine.id,
      status: machine.status,
      lastUpdated: machine.updatedAt,
    };
  }
}
