import { Module } from '@nestjs/common';
import { PestController } from './pest.controller';
import { PestService } from './pest.service';
import { SequelizeModule } from '@nestjs/sequelize';
import Pest from './pest.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [PestController],
  providers: [PestService],

  imports: [SequelizeModule.forFeature([Pest]), AuthModule],
  exports: [PestService],
})
export class PestModule {}
