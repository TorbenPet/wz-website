import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { MissionService } from './mission.service';
import { CreateMissionDto } from './dtos/CreateMissionDto';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';

@UseGuards(AuthGuard, CoworkerGuard)
@Controller('mission')
export class MissionController {
  constructor(private readonly missionService: MissionService) {}

  @Post('')
  async create(@Body() dto: CreateMissionDto) {
    return this.missionService.create(dto);
  }
}
