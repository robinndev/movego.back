import { Controller, Get, Post } from '@nestjs/common';
import { AwsService } from './aws.service';

@Controller('aws')
export class AwsController {
  constructor(private readonly awsService: AwsService) {}

  @Post('create-instance')
  async createInstance() {
    return this.awsService.createInstance();
  }

  @Get('list-instances')
  async listInstances() {
    return this.awsService.listInstances();
  }
}
