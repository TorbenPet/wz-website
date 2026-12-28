import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { types } from 'pg';
import { MODELS } from './modules';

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
        return {
          name: 'postgres', // Very important to set the name of the connection
          dialect: 'postgres',
          host: configService.getOrThrow<string>('DB_HOST'),
          port: +configService.getOrThrow<number>('DB_PORT'),
          username: configService.getOrThrow<string>('DB_USERNAME'),
          password: configService.getOrThrow<string>('DB_PASSWORD'),
          database: configService.getOrThrow<string>('DB_DATABASE'),
          autoLoadModels: true, // load models automatically
          synchronize: configService.get<string>('NODE_ENV') === 'development',
          models: MODELS,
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
