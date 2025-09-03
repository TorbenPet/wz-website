import { Module } from '@nestjs/common';
import { AngestellterService } from './angestellter.service';
import { AngestellterController } from './angestellter.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Angestellter } from './entity/angestellter.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [SequelizeModule.forFeature([Angestellter]), AuthModule],
  controllers: [AngestellterController],
  providers: [AngestellterService],
})
export class AngestellterModule {}
