import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import Address from './address.entity';

@Injectable()
export class AddressService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(Address)
    private readonly address: typeof Address,
  ) {}

  async findAll() {
    const addresses = await this.address.findAll();
    return addresses;
  }

  async findById(id: number) {
    const address = await this.address.findByPk(id);
    if (!address) {
      throw new NotFoundException('Requested address not found.');
    }
    return address;
  }

  async create(data: Address) {
    const address = await this.address.create(data);
    return address;
  }

  async update(id: number, data: Partial<Address>) {
    const address = await this.findById(id);
    return address.update(data);
  }
}
