import { Module } from '@nestjs/common';
import { AuthModule } from 'src/auth/auth.module';
import { SequelizeModule } from '@nestjs/sequelize';
import UserAcc from './user.entity';
import UserGroup from './userGroup/userGroup.entity';
import UserGroupMembers from './userGroups_members/userGroups_members.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
  imports: [
    SequelizeModule.forFeature([UserAcc, UserGroup, UserGroupMembers]),
    AuthModule,
  ],
  exports: [],

  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
