import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { PrismaModule } from './modules/prisma/prisma.module';
import { WalletModule } from './modules/wallet/wallet.module';

import { ConfigModule } from '@nestjs/config';
import { AwsModule } from './modules/aws/aws.module';
import { RemoteAccessModule } from './modules/remote-access/remote-access.module';

@Module({
  imports: [
    UserModule,
    PrismaModule,
    WalletModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AwsModule,
    RemoteAccessModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
