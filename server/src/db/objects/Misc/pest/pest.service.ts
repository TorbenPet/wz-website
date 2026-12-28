import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import Pest from './pest.entity';

@Injectable()
export class PestService {
  constructor(
    @InjectConnection()
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
    @InjectModel(Pest)
    private readonly pestModule: typeof Pest,
  ) {}

  async findAll() {
    const pests = await this.pestModule.findAll();
    return pests;
  }

  async findById(id: number) {
    const pest = await this.pestModule.findByPk(id);
    if (!pest) {
      throw new NotFoundException('Schädling nicht gefunden.');
    }
    return pest;
  }

  async create(data: Pest) {
    const pest = await this.pestModule.create(data);
    return pest;
  }

  async update(id: number, data: Partial<Pest>) {
    const pest = await this.findById(id);
    return pest.update(data);
  }
}
