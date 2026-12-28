import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { PestService } from './pest.service';
import Pest from './pest.entity';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';

@UseGuards(AuthGuard, CoworkerGuard)
@Controller('pest')
export class PestController {
  constructor(private readonly pestService: PestService) {}

  @Get('all')
  async findAll() {
    return await this.pestService.findAll();
  }

  @Get('id/:id')
  async findById(@Param() id: number) {
    return await this.pestService.findById(id);
  }

  @Post('')
  async create(@Body() data: any) {
    return await this.pestService.create(data);
  }

  @Patch('')
  async update(@Body('id') id: number, @Body('data') data: Partial<Pest>) {
    return await this.pestService.update(id, data);
  }
}
