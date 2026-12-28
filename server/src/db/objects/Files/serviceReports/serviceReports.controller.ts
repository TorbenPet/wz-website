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
import { FileInterceptor } from '@nestjs/platform-express';
import { ClientDocumentType } from 'src/util/types/types';
// @ts-ignore
import type { Multer } from 'multer';
import { FileService } from '../File/file.service';
import { getStorageDir, STORAGE_SCHEMA } from 'src/modules/Files/StorageSchema';
import { ServiceReportsService } from './serviceReports.service';
import ServiceReports from './serviceReports.entity';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';

@UseGuards(AuthGuard, CoworkerGuard)
@Controller('serviceReports')
export class ServiceReportsController {
  constructor(
    private readonly serviceReportsService: ServiceReportsService,
    private readonly fileService: FileService,
  ) {}

  @Get('all')
  async findAll() {
    return this.serviceReportsService.findAll();
  }

  @Get('id/:id')
  async findById(id: number) {
    return this.serviceReportsService.findById(id);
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
    @Body('missionId', ParseIntPipe) missionId: number,
    @Body('clientId', ParseIntPipe) clientId: number,
  ) {
    const storagePath = getStorageDir(
      STORAGE_SCHEMA.client.$clientId$.serviceReports.base,
      { clientId },
    );
    const fileDir = getStorageDir(storagePath, { clientId });
    const dbFile = await this.fileService.create(
      fileName,
      fileDir,
      file.buffer,
    );

    return this.serviceReportsService.create({
      missionId,
      fileId: dbFile.id,
    });
  }

  @Patch('')
  async update(
    @Body('id') id: number,
    @Body('data') data: Partial<ServiceReports>,
  ) {
    return this.serviceReportsService.update(id, data);
  }
}
