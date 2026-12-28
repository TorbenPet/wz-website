import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import Client from './client.entity';
import Address from '../address/address.entity';
import Mission from '../../Mission/mission/mission.entity';
import Pest from '../../Misc/pest/pest.entity';
import ServiceReports from '../../Files/serviceReports/serviceReports.entity';
import ClientDocument from '../../Files/clientDocument/clientDocument.entity';
import File from '../../Files/File/entity/file.entity';

@Injectable()
export class ClientPortalService {
  constructor(@InjectModel(Client) private readonly clients: typeof Client) {}

  async findOwn(clientId: number) {
    const client = await this.clients.findByPk(clientId, {
      attributes: ['id'],
      include: [
        {
          model: Address,
          attributes: [
            'name',
            'name2',
            'street',
            'zip',
            'city',
            'country',
            'email',
            'phoneNumber',
          ],
        },
        {
          model: Mission,
          attributes: [
            'id',
            'clientId',
            'title',
            'description',
            'missionDate',
            'status',
          ],
          include: [
            { model: Pest, attributes: ['name'] },
            {
              model: ServiceReports,
              attributes: ['id', 'fileId', 'createdAt'],
            },
          ],
        },
        {
          model: ClientDocument,
          attributes: ['id', 'fileId', 'documentType'],
          include: [{ model: File, attributes: ['fileName'] }],
        },
      ],
    });
    if (!client) throw new NotFoundException('Kunde wurde nicht gefunden.');
    return client;
  }
}
