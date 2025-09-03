import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthGuard } from './auth.guard';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import UserAcc from 'src/user/user.entity';
import UserGroup from 'src/user/userGroup/userGroup.entity';
import UserGroupMembers from 'src/user/userGroups_members/userGroups_members.entity';
import { AuthController } from './auth.controller';

@Module({
  imports: [
    SequelizeModule.forFeature([UserAcc, UserGroup, UserGroupMembers]),
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('AUTH_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ],
  providers: [AuthGuard],
  controllers: [AuthController],
  exports: [JwtModule, AuthGuard],
})
export class AuthModule {}
