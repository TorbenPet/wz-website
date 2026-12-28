import { Module } from '@nestjs/common';
import { ClientService } from './client.service';
import { ClientController } from './client.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import Client from './client.entity';
import { AuthModule } from 'src/auth/auth.module';
import { ClientPortalService } from './client-portal.service';

@Module({
  controllers: [ClientController],
  providers: [ClientService, ClientPortalService],

  imports: [SequelizeModule.forFeature([Client]), AuthModule],
  exports: [ClientService],
})
export class ClientModule {}
