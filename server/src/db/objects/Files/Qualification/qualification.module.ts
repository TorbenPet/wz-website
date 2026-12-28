import { Module } from '@nestjs/common';
import { QualificationService } from './qualification.service';
import { QualificationController } from './qualification.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import CoworkerQualification from './entity/coworkerQualification.entity';
import QualificationType from './entity/qualificationType.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [QualificationController],
  providers: [QualificationService],

  imports: [
    SequelizeModule.forFeature([CoworkerQualification, QualificationType]),
    AuthModule,
  ],
})
export class QualificationModule {}
