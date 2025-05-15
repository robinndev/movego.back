import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { RemoteAccessController } from './presentation/remote-access.controller';
import { ConnectMachineUseCase } from './application/use-cases/connect-machine.use-case';
import { ListMachinesUseCase } from './application/use-cases/list-machines.use-case';
import { GUACAMOLE_REPOSITORY } from './domain/repository/guacamole.repository';
import { GuacamoleRepositoryImpl } from './infrastructure/guacamole/guacamole.repository.impl';

@Module({
  imports: [PrismaModule],
  controllers: [RemoteAccessController],
  providers: [
    ConnectMachineUseCase,
    ListMachinesUseCase,
    {
      provide: GUACAMOLE_REPOSITORY,
      useClass: GuacamoleRepositoryImpl,
    },
  ],
})
export class RemoteAccessModule {}
