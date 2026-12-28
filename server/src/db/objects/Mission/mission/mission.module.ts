import { Module } from '@nestjs/common';
import { MissionController } from './mission.controller';
import { MissionService } from './mission.service';
import { SequelizeModule } from '@nestjs/sequelize';
import Mission from './mission.entity';
import MissionCoworker from './mission_coworker.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [MissionController],
  providers: [MissionService],

  imports: [SequelizeModule.forFeature([Mission, MissionCoworker]), AuthModule],
  exports: [MissionService],
})
export class MissionModule {}
