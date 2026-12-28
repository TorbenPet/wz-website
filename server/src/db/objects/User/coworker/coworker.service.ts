import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import Coworker from './coworker.entity';
import Address from '../address/address.entity';

@Injectable()
export class CoworkerService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(Coworker)
    private readonly coworker: typeof Coworker,
  ) {}

  async findAll() {
    const coworkers = await this.coworker.findAll({
      include: [
        { model: Address, attributes: ['name', 'email', 'phoneNumber'] },
      ],
    });
    return coworkers;
  }

  async findById(id: number) {
    const coworker = await this.coworker.findByPk(id);
    if (!coworker) {
      throw new NotFoundException('Mitarbeiter nicht gefunden.');
    }
    return coworker;
  }

  async create(data: Coworker) {
    const coworker = await this.coworker.create(data);
    return coworker;
  }

  async update(id: number, data: Partial<Coworker>) {
    const coworker = await this.findById(id);
    return coworker.update(data);
  }
}
