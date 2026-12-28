import { Module } from '@nestjs/common';
import { NoteController } from './note.controller';
import { NoteService } from './note.service';
import { SequelizeModule } from '@nestjs/sequelize';
import Note from './note.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [NoteController],
  providers: [NoteService],
  imports: [SequelizeModule.forFeature([Note]), AuthModule],
  exports: [NoteService],
})
export class NoteModule {}
