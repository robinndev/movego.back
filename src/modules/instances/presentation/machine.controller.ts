// src/modules/machines/presentation/machine.controller.ts

import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ProvisionMachineDTO } from '../application/dto/provision-machine.dto';
import { MachineStatusDTO } from '../application/dto/machine-status.dto';
import { ProvisionMachineUseCase } from '../application/use-cases/provision-machine.use-case';
import { GetMachineStatusUseCase } from '../application/use-cases/get-machine-status.use-case';

@Controller('machines')
export class MachineController {
  constructor(
    private readonly provisionMachineUseCase: ProvisionMachineUseCase,
    private readonly getMachineStatusUseCase: GetMachineStatusUseCase,
  ) {}

  @Post('provision')
  async provision(@Body() dto: ProvisionMachineDTO): Promise<{ id: string }> {
    try {
      const machineId = await this.provisionMachineUseCase.execute(dto);
      return { id: machineId };
    } catch (err: any) {
      throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id/status')
  async getStatus(@Param('id') id: string): Promise<MachineStatusDTO> {
    try {
      return await this.getMachineStatusUseCase.execute(id);
    } catch (err: any) {
      throw new HttpException(err.message, HttpStatus.NOT_FOUND);
    }
  }
}
