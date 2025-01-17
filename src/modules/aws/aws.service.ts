import { Injectable } from '@nestjs/common';
import {
  EC2Client,
  RunInstancesCommand,
  DescribeInstancesCommand,
} from '@aws-sdk/client-ec2';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AwsService {
  private ec2Client: EC2Client;

  constructor(private readonly configService: ConfigService) {
    this.ec2Client = new EC2Client({
      region: this.configService.get<string>('AWS_REGION'),
      credentials: {
        accessKeyId: 'ASIAZPPF7VNU6WYU436E',
        secretAccessKey: '/3q33Wx9IrryaKb9J5wM6xoMm8Cbn2h+Y7c3Tu9N',
      },
    });
  }

  async createInstance() {
    const params: any = {
      ImageId: 'ami-12345678', // Substitua pela ID da AMI que deseja usar
      InstanceType: 't2.micro',
      MinCount: 1,
      MaxCount: 1,
    };

    try {
      const command = new RunInstancesCommand(params);
      const response = await this.ec2Client.send(command);
      return response;
    } catch (error) {
      console.error('Erro ao criar instância EC2:', error);
      throw error;
    }
  }

  async listInstances() {
    try {
      const command = new DescribeInstancesCommand({});
      const response = await this.ec2Client.send(command);
      return response.Reservations?.flatMap(
        (reservation) => reservation.Instances,
      );
    } catch (error) {
      console.error('Erro ao listar instâncias EC2:', error);
      throw error;
    }
  }
}
