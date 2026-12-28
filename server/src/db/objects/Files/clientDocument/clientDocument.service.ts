import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import ClientDocument from './clientDocument.entity';
import { ClientDocumentType } from 'src/util/types/types';

@Injectable()
export class ClientDocumentService {
  constructor(
    @InjectConnection()
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
    @InjectModel(ClientDocument)
    private readonly clientDocument: typeof ClientDocument,
  ) {}

  async findAll() {
    const clientDocuments = await this.clientDocument.findAll();
    return clientDocuments;
  }

  async findById(id: number) {
    const clientDocument = await this.clientDocument.findByPk(id);
    if (!clientDocument) {
      throw new NotFoundException('Schädling nicht gefunden.');
    }
    return clientDocument;
  }

  async create(data: {
    clientId: number;
    documentType: ClientDocumentType;
    fileId: number;
  }) {
    const clientDocument = await this.clientDocument.create(data);
    return clientDocument;
  }

  async update(id: number, data: Partial<ClientDocument>) {
    const clientDocument = await this.findById(id);
    return clientDocument.update(data);
  }
}
