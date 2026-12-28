import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import Note from './note.entity';

@Injectable()
export class NoteService {
  constructor(
    @InjectConnection()
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
    @InjectModel(Note)
    private readonly noteModule: typeof Note,
  ) {}

  async findAll() {
    const notes = await this.noteModule.findAll();
    return notes;
  }

  async findById(id: number) {
    const note = await this.noteModule.findByPk(id);
    if (!note) {
      throw new NotFoundException('Schädling nicht gefunden.');
    }
    return note;
  }

  async create(data: { note: string; missionId?: number; clientId?: number }) {
    const note = await this.noteModule.create(data);
    return note;
  }

  async update(id: number, data: Partial<Note>) {
    const note = await this.findById(id);
    return note.update(data);
  }
}
