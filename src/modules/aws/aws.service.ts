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
      profile: 'default',
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        // sessionToken: process.env.AWS_SESSION_TOKEN,
      },
    });
  }

  async createInstance() {
    const params: any = {
      ImageId: 'ami-07dfba995513840b5', // ID da AMI fornecida
      // InstanceType: 't2.micro', // Tipo de instância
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
