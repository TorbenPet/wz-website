import { Module } from '@nestjs/common';
import { CoworkerController } from './coworker.controller';
import { CoworkerService } from './coworker.service';
import { SequelizeModule } from '@nestjs/sequelize';
import Coworker from './coworker.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [CoworkerController],
  providers: [CoworkerService],

  imports: [SequelizeModule.forFeature([Coworker]), AuthModule],
  exports: [CoworkerService],
})
export class CoworkerModule {}
