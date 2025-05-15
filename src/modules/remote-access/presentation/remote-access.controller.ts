import { Controller, Get, Post, Param } from '@nestjs/common';
import { ListMachinesUseCase } from '../application/use-cases/list-machines.use-case';
import { ConnectMachineUseCase } from '../application/use-cases/connect-machine.use-case';

@Controller('remote-access')
export class RemoteAccessController {
  constructor(
    private readonly listMachines: ListMachinesUseCase,
    private readonly connectMachine: ConnectMachineUseCase,
  ) {}

  @Get('machines')
  async list() {
    const result = await this.listMachines.execute();
    return result;
  }

  @Post('machines/:id/connect')
  async connect(@Param('id') id: string) {
    return await this.connectMachine.execute(id);
  }
}
