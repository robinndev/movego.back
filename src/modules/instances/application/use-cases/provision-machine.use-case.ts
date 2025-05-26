import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { ProvisionMachineDTO } from '../dto/provision-machine.dto';
import { Machine } from '../../domain/entity/machine.entity';
import {
  MACHINE_REPOSITORY,
  MachineRepository,
} from '../../domain/repository/machine.repository';
import { TerraformProvisionerService } from '../../infrastructure/terraform-provisioner.service';

@Injectable()
export class ProvisionMachineUseCase {
  constructor(
    @Inject(MACHINE_REPOSITORY) private machineRepository: MachineRepository,
    private readonly terraformService: TerraformProvisionerService,
  ) {}

  async execute(dto: ProvisionMachineDTO): Promise<string> {
    const id = uuidv4();

    const machine = new Machine(
      id,
      dto.name,
      dto.cpu,
      dto.memory,
      dto.disk,
      dto.os,
      dto.cloudProvider,
      dto.region,
      'provisioning',
      undefined,
      dto.instanceType,
      new Date(),
      new Date(),
      undefined,
    );

    // await this.machineRepository.create(machine);

    switch (dto.cloudProvider.toLowerCase()) {
      case 'aws':
        await this.provisionAwsMachine(machine);
        break;
      default:
        await this.provisionDefaultMachine(machine);
        break;
    }

    return machine.id;
  }

  private async provisionAwsMachine(machine: Machine): Promise<void> {
    await this.terraformService.provisionMachine(machine.id, {
      name: machine.name,
      cpu: machine.cpu,
      memory: machine.memory,
      disk: machine.disk,
      os: machine.os,
      cloud_provider: machine.cloudProvider,
      region: machine.region,
      instance_type: machine.instanceType,
    });
  }

  private async provisionDefaultMachine(machine: Machine): Promise<void> {
    await this.terraformService.provisionMachine(machine.id, {
      name: machine.name,
      cpu: machine.cpu,
      memory: machine.memory,
      disk: machine.disk,
      os: machine.os,
      cloud_provider: machine.cloudProvider,
      region: machine.region,
    });
  }
}
