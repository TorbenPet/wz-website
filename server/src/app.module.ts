import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { getEnvFilePath } from './util/helper';
import { DatabaseModule } from './util/db/db.module';
import { UserModule } from './user/user.module';
import { SequelizeModule } from '@nestjs/sequelize';
import UserAcc from './user/user.entity';
import UserGroup from './user/userGroup/userGroup.entity';
import UserGroupMembers from './user/userGroups_members/userGroups_members.entity';
import { TicketController } from './ticket/ticket.controller';
import { TicketModule } from './ticket/ticket.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: getEnvFilePath(),
      isGlobal: true,
    }),
    SequelizeModule.forFeature([UserAcc, UserGroup, UserGroupMembers]),
    DatabaseModule,
    AuthModule,
    UserModule,
    TicketModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
