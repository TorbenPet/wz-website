import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as path from 'path';
import ClientDocument from '../clientDocument/clientDocument.entity';
import Mission from '../../Mission/mission/mission.entity';
import ServiceReports from '../serviceReports/serviceReports.entity';
import File from './entity/file.entity';

@Injectable()
export class ClientFileService {
  constructor(
    @InjectModel(ClientDocument)
    private readonly documents: typeof ClientDocument,
    @InjectModel(Mission) private readonly missions: typeof Mission,
  ) {}

  async serveOwn(clientId: number, fileId: number): Promise<string> {
    const document = await this.documents.findOne({
      where: { clientId, fileId },
      attributes: ['id'],
      include: [{ model: File, attributes: ['path'], required: true }],
    });
    if (document?.file?.path) return path.resolve(document.file.path);

    const mission = await this.missions.findOne({
      where: { clientId },
      attributes: ['id'],
      include: [
        {
          model: ServiceReports,
          where: { fileId },
          required: true,
          attributes: ['id'],
          include: [{ model: File, attributes: ['path'], required: true }],
        },
      ],
    });
    const file = mission?.serviceReports[0]?.file;
    if (!file?.path) throw new NotFoundException('Datei wurde nicht gefunden.');
    return path.resolve(file.path);
  }
}
