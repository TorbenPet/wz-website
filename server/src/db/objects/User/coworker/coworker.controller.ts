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
import { CoworkerService } from './coworker.service';
import Coworker from './coworker.entity';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';

@UseGuards(AuthGuard, CoworkerGuard)
@Controller('coworker')
export class CoworkerController {
  constructor(private readonly coworkerService: CoworkerService) {}

  @Get('all')
  async findAll() {
    return this.coworkerService.findAll();
  }

  @Get('id/:id')
  async findById(@Param('id') id: number) {
    return this.coworkerService.findById(id);
  }

  @Post('')
  async create(@Body() data: Coworker) {
    return await this.coworkerService.create(data);
  }

  @Patch('')
  async update(@Body('id') id: number, @Body('data') data: Partial<Coworker>) {
    return await this.coworkerService.update(id, data);
  }
}
