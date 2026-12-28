import { Module } from '@nestjs/common';
import { ServiceReportsController } from './serviceReports.controller';
import { ServiceReportsService } from './serviceReports.service';
import { SequelizeModule } from '@nestjs/sequelize';
import File from '../File/entity/file.entity';
import { FileModule } from '../File/file.module';
import ServiceReports from './serviceReports.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [ServiceReportsController],
  providers: [ServiceReportsService],
  exports: [ServiceReportsService],
  imports: [
    SequelizeModule.forFeature([ServiceReports, File]),
    FileModule,
    AuthModule,
  ],
})
export class ServiceReportsModule {}
