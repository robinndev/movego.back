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
      region: 'eu-central-1',
      credentials: {
        accessKeyId: 'ASIAZPPF7VNURCSYCSST',
        secretAccessKey: 'rc4UdGQxwBz8ScT853fB8qFrSZFijyeQ0du6yQFL',
        sessionToken:
          'IQoJb3JpZ2luX2VjELf//////////wEaCXVzLWVhc3QtMSJIMEYCIQCbue4wkoQ61wh3O5Og8h5nk7W2H8CDCTImrcz5fCGTsAIhANGnMJBA2A0EM9daCrT+mdPp8/Xy8JXpOs0vB0PgV+YyKpUDCK///////////wEQABoMNjUxNzA2NzM5NTYxIgxPDVzftDNBfB5ZcAYq6QJOeeqjrIAIaiVILVAHkCE3qJQK9jra5WrVibdANuF4HZocqoNYrJeRk0hj+PpdHQzDdjeVuV4RARxdq9/zC5CZcqAmDmcjs2ljWQNmkvZucZfO+shL2yM78J6JskAgtkq4/sxydzCW1kyKE2gFFqRMKTyuUJkTT7GQLj1kwueW3b71/q9uY2YUdJ6xkYJLmk7/Jk5VA+AzF4ms6dBFD67r3t8TETVA4gJe9ohgM+LSoxeOelWf3QcZK4dEKPP9/TVE+uudc9Jiz69IyrQejbHzY47BO466dejDRw18cNlQHjTdGpjmPUz3BlKpi2t41negIMQ+PPFkC+b1vMbf94InkcSXV+cknTvFGtxY5teIfrR8Aw2hnrFtMxFIDaNAN0hwt9vb13tQQbGzDqB+rrBXzoesBpzXUhnzsEwk3x64j+0ISKjhHnZ3cwa11XdfGANsGW6XvAQQux6fAGgbmvOhc29mXKtDtwA8MNyUu7wGOqUBH6STuIyIIPr4FTlee387AAs0zT4mlR/MmE9PEXvsOkFftTRc73aFR7IBI9EasCvvGHLuijZRTIAH+yzGktkChpAMvCFoSmZYpke1vt6DaFBJpZGYRAK7TCgqg8YFqZNhS93+dYf4ssYLXbLhcB8kcwSGmkAHsaMYTZUxBmJzn4AuvbuDmBOCeYoMMJTJgQLLCo5HFxK8rYU5gMt8CXgOn85Ygb5u',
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
