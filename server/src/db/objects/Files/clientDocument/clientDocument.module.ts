import { Module } from '@nestjs/common';
import { ClientDocumentController } from './clientDocument.controller';
import { ClientDocumentService } from './clientDocument.service';
import { SequelizeModule } from '@nestjs/sequelize';
import ClientDocument from './clientDocument.entity';
import File from '../File/entity/file.entity';
import { FileModule } from '../File/file.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [ClientDocumentController],
  providers: [ClientDocumentService],
  exports: [ClientDocumentService],
  imports: [
    SequelizeModule.forFeature([ClientDocument, File]),
    FileModule,
    AuthModule,
  ],
})
export class ClientDocumentModule {}
