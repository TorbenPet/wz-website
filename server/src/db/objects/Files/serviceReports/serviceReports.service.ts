import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import { ClientDocumentType } from 'src/util/types/types';
import ServiceReports from './serviceReports.entity';

@Injectable()
export class ServiceReportsService {
  constructor(
    @InjectConnection()
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
    @InjectModel(ServiceReports)
    private readonly serviceReports: typeof ServiceReports,
  ) {}

  async findAll() {
    const clientDocuments = await this.serviceReports.findAll();
    return clientDocuments;
  }

  async findById(id: number) {
    const clientDocument = await this.serviceReports.findByPk(id);
    if (!clientDocument) {
      throw new NotFoundException('Schädling nicht gefunden.');
    }
    return clientDocument;
  }

  async create(data: { missionId: number; fileId: number }) {
    const clientDocument = await this.serviceReports.create(data);
    return clientDocument;
  }

  async update(id: number, data: Partial<ServiceReports>) {
    const clientDocument = await this.findById(id);
    return clientDocument.update(data);
  }
}
