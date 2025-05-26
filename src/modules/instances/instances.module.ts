import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { MachineController } from './presentation/machine.controller';
import { ProvisionMachineUseCase } from './application/use-cases/provision-machine.use-case';
import { GetMachineStatusUseCase } from './application/use-cases/get-machine-status.use-case';
import { MACHINE_REPOSITORY } from './domain/repository/machine.repository';
import { InMemoryMachineRepository } from './infrastructure/machine.repository.impl';
import { TerraformProvisionerService } from './infrastructure/terraform-provisioner.service';

@Module({
  imports: [PrismaModule],
  controllers: [MachineController],
  providers: [
    ProvisionMachineUseCase,
    GetMachineStatusUseCase,
    {
      provide: MACHINE_REPOSITORY,
      useClass: InMemoryMachineRepository,
    },
    TerraformProvisionerService,
  ],
})
export class InstancesModule {}
