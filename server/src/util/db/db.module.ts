import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { types } from 'pg';
import { Angestellter } from 'src/angestellter/entity/angestellter.entity';
import UserAcc from 'src/user/user.entity';
import UserGroup from 'src/user/userGroup/userGroup.entity';
import UserGroupMembers from 'src/user/userGroups_members/userGroups_members.entity';

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        types.setTypeParser(1114, (stringValue) => {
          const temp = new Date(stringValue);
          return new Date(
            Date.UTC(
              temp.getFullYear(),
              temp.getMonth(),
              temp.getDate(),
              temp.getHours(),
              temp.getMinutes(),
              temp.getSeconds(),
              temp.getMilliseconds(),
            ),
          );
        });
        const isDemo =
          configService.getOrThrow<string>('DEMO') === 'true' ||
          configService.get<string>('NODE_ENV') === 'development';
        return {
          name: 'postgres', // Very important to set the name of the connection
          dialect: 'postgres',
          host: configService.getOrThrow<string>('DB_HOST'),
          port: +configService.getOrThrow<number>('DB_PORT'),
          username: configService.getOrThrow<string>('DB_USERNAME'),
          password: configService.getOrThrow<string>('DB_PASSWORD'),
          database: isDemo
            ? configService.getOrThrow<string>('DB_DEMO_DATABASE')
            : configService.getOrThrow<string>('DB_DATABASE'),
          autoLoadModels: true, // load models automatically
          synchronize: false, // Disabled - manual database schema management
          models: [UserAcc, UserGroup, UserGroupMembers, Angestellter],
          // models: [path.resolve(__dirname, '../**/*.entity{.ts,.js}')],
          logging: false, // Disabled to reduce terminal noise - use winston for application logging
          dialectOptions: {
            useUTC: true,
          },
        };
      },
    }),
  ],
})
export class DatabaseModule {}
