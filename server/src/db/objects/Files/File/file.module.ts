import { Module } from '@nestjs/common';
import { FileController } from './file.controller';
import { FileService } from './file.service';
import { SequelizeModule } from '@nestjs/sequelize';
import File from './entity/file.entity';
import { AuthModule } from 'src/auth/auth.module';
import ClientDocument from '../clientDocument/clientDocument.entity';
import Mission from '../../Mission/mission/mission.entity';
import { ClientFileService } from './client-file.service';

@Module({
  controllers: [FileController],
  providers: [FileService, ClientFileService],
  imports: [SequelizeModule.forFeature([File, ClientDocument, Mission]), AuthModule],
  exports: [FileService],
})
export class FileModule {}
