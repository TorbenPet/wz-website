import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { ClientService } from './client.service';
import Client from './client.entity';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';
import { AuthenticatedRequest } from 'src/auth/auth.service';
import { ClientPortalService } from './client-portal.service';

@UseGuards(AuthGuard)
@Controller('client')
export class ClientController {
  constructor(
    private readonly clientService: ClientService,
    private readonly clientPortalService: ClientPortalService,
  ) {}

  @Get('all')
  @UseGuards(CoworkerGuard)
  async findAll(
    @Query('page', ParseIntPipe) page: number,
    @Query('pageSize', ParseIntPipe) pageSize: number,
    @Query('query') query: string | undefined,
  ) {
    return await this.clientService.findAll(query, page, pageSize);
  }

  @Get('id/:id')
  async findById(
    @Param('id', ParseIntPipe) id: number,
    @Req() request: AuthenticatedRequest,
  ) {
    if (request.user.accountType === 'coworker') {
      return this.clientService.findById(id);
    }
    if (request.user.accountType !== 'client') {
      throw new ForbiddenException();
    }
    if (request.user.profileId !== id) {
      throw new NotFoundException('Kunde wurde nicht gefunden.');
    }
    return this.clientPortalService.findOwn(request.user.profileId);
  }

  @Get('search/:searchInput')
  @UseGuards(CoworkerGuard)
  async search(@Param() searchInput: string) {
    return await this.clientService.search(searchInput);
  }

  @Post('')
  @UseGuards(CoworkerGuard)
  async create(@Body() data: Client) {
    return await this.clientService.create(data);
  }

  @Patch('')
  @UseGuards(CoworkerGuard)
  async update(@Body('id') id: number, @Body('data') data: Partial<Client>) {
    return await this.clientService.update(id, data);
  }
}
