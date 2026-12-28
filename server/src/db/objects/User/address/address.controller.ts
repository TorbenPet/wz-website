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
import { AddressService } from './address.service';
import Address from './address.entity';
import { AuthGuard } from 'src/auth/auth.guard';
import { CoworkerGuard } from 'src/auth/coworker.guard';

@UseGuards(AuthGuard, CoworkerGuard)
@Controller('address')
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Get('all')
  async findAll() {
    return await this.addressService.findAll();
  }

  @Get('id/:id')
  async findById(@Param() id: number) {
    return await this.addressService.findById(id);
  }

  @Post('')
  async create(@Body() data: Address) {
    return await this.addressService.create(data);
  }

  @Patch('')
  async update(@Body('id') id: number, @Body('data') data: Partial<Address>) {
    const { id: _, ...props } = data;
    return await this.addressService.update(id, props);
  }
}
