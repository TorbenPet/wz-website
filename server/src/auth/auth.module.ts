import { Module } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { CoworkerGuard } from './coworker.guard';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { MailService } from './mail.service';
import LoginData from 'src/db/objects/User/loginData/loginData.entity';
import Address from 'src/db/objects/User/address/address.entity';
import Coworker from 'src/db/objects/User/coworker/coworker.entity';
import Client from 'src/db/objects/User/client/client.entity';
import AccountInvitation from 'src/db/objects/Auth/accountInvitation.entity';
import AuthSession from 'src/db/objects/Auth/authSession.entity';

@Module({
  imports: [
    ConfigModule,
    SequelizeModule.forFeature([
      LoginData,
      Address,
      Coworker,
      Client,
      AccountInvitation,
      AuthSession,
    ]),
  ],
  providers: [AuthGuard, CoworkerGuard, AuthService, MailService],
  controllers: [AuthController],
  exports: [AuthGuard, CoworkerGuard, AuthService],
})
export class AuthModule {}
