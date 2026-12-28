import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { NoteService } from './note.service';
import Note from './note.entity';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';

@UseGuards(AuthGuard, CoworkerGuard)
@Controller('note')
export class NoteController {
  constructor(private readonly noteService: NoteService) {}

  @Get('all')
  async findAll() {
    return this.noteService.findAll();
  }

  @Get('id/:id')
  async findById(id: number) {
    return this.noteService.findById(id);
  }

  @Post('')
  async create(
    @Body('note') note: string,
    @Body('missionId') missionId?: number,
    @Body('clientId') clientId?: number,
  ) {
    return this.noteService.create({ note, missionId, clientId });
  }

  @Patch('')
  async update(@Body('id') id: number, @Body('data') data: Partial<Note>) {
    return this.noteService.update(id, data);
  }
}
