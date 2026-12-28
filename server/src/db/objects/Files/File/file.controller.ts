import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { FileService } from './file.service';
import File from './entity/file.entity';
import { Response } from 'express';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';
import { AuthenticatedRequest } from 'src/auth/auth.service';
import { ClientFileService } from './client-file.service';

@UseGuards(AuthGuard)
@Controller('file')
export class FileController {
  constructor(
    private readonly fileService: FileService,
    private readonly clientFileService: ClientFileService,
  ) {}

  @Get('all')
  @UseGuards(CoworkerGuard)
  async findAll() {
    return this.fileService.findAll();
  }

  @Get('id/:id')
  @UseGuards(CoworkerGuard)
  async findById(id: number) {
    return this.fileService.findById(id);
  }

  // @Post('')
  // async create(@Body('data') data: File) {
  //   return this.fileService.create(data);
  // }

  @Patch('')
  @UseGuards(CoworkerGuard)
  async update(@Body('id') id: number, @Body('data') data: Partial<File>) {
    return this.fileService.update(id, data);
  }

  @Get('serve')
  async serve(
    @Query('id', ParseIntPipe) id: number,
    @Req() request: AuthenticatedRequest,
    @Res() res: Response,
  ) {
    const user = request.user;
    let file: string;
    if (user.accountType === 'coworker') {
      file = await this.fileService.serve(id);
    } else if (user.accountType === 'client') {
      file = await this.clientFileService.serveOwn(user.profileId, id);
    } else {
      throw new ForbiddenException();
    }
    return res.sendFile(file);
  }
}
