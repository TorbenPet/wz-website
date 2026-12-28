import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ClientDocumentService } from './clientDocument.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { ClientDocumentType } from 'src/util/types/types';
import ClientDocument from './clientDocument.entity';
// @ts-ignore
import type { Multer } from 'multer';
import { FileService } from '../File/file.service';
import { getStorageDir, STORAGE_SCHEMA } from 'src/modules/Files/StorageSchema';
import { getFileDirFromClientDocType } from './clientDocument.util';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';

@UseGuards(AuthGuard, CoworkerGuard)
@Controller('clientDocument')
export class ClientDocumentController {
  constructor(
    private readonly clientDocumentService: ClientDocumentService,
    private readonly fileService: FileService,
  ) {}

  @Get('all')
  async findAll() {
    return this.clientDocumentService.findAll();
  }

  @Get('id/:id')
  async findById(id: number) {
    return this.clientDocumentService.findById(id);
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      limits: {
        fileSize: 10 * 1024 * 1024, // 10 MB
      },
      fileFilter: (req, file, callback) => {
        const allowed = ['application/pdf', 'image/jpeg', 'image/png'];

        if (!allowed.includes(file.mimetype)) {
          return callback(new Error('Ungültiger Dateityp'), false);
        }

        callback(null, true);
      },
    }),
  )
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body('fileName') fileName: string,
    @Body('clientId', ParseIntPipe) clientId: number,
    @Body('documentType') documentType: ClientDocumentType,
  ) {
    const storagePath = getFileDirFromClientDocType(documentType);
    const fileDir = getStorageDir(storagePath, { clientId });
    const dbFile = await this.fileService.create(
      fileName,
      fileDir,
      file.buffer,
    );

    return this.clientDocumentService.create({
      clientId,
      documentType,
      fileId: dbFile.id,
    });
  }

  @Patch('')
  async update(
    @Body('id') id: number,
    @Body('data') data: Partial<ClientDocument>,
  ) {
    return this.clientDocumentService.update(id, data);
  }
}
