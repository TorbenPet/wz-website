import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { FindOptions, Op, Sequelize, WhereOptions } from 'sequelize';
import Client from './client.entity';
import Address from '../address/address.entity';
import Mission from '../../Mission/mission/mission.entity';
import Note from '../../Misc/note/note.entity';
import ClientDocument from '../../Files/clientDocument/clientDocument.entity';
import File from '../../Files/File/entity/file.entity';
import Coworker from '../coworker/coworker.entity';
import CoworkerQualification from '../../Files/Qualification/entity/coworkerQualification.entity';
import QualificationType from '../../Files/Qualification/entity/qualificationType.entity';
import Pest from '../../Misc/pest/pest.entity';
import ServiceReports from '../../Files/serviceReports/serviceReports.entity';

@Injectable()
export class ClientService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(Client)
    private readonly clients: typeof Client,
  ) {}

  async findAll(query: string | undefined, page: number, pageSize: number) {
    let args: FindOptions<Partial<Client>> = {
      where: undefined,
      limit: pageSize,
      offset: page * pageSize,
      include: [
        {
          model: Address,
        },
        {
          model: Mission,
          include: [
            {
              model: Coworker,
              include: [
                { model: Address, attributes: ['name', 'phoneNumber'] },
                {
                  model: CoworkerQualification,
                  include: [{ model: QualificationType }],
                },
              ],
            },
            { model: Pest },
            { model: ServiceReports },
          ],
        },
        {
          model: Note,
        },
        {
          model: ClientDocument,
          include: [
            {
              model: File,
              attributes: ['fileName'],
            },
          ],
        },
      ],
    };
    if (query) {
      args.subQuery = false;
      args.where = {
        [Op.or]: [
          ...(Number.isInteger(Number(query)) ? [{ id: Number(query) }] : []),
          { '$address.name$': { [Op.iLike]: `%${query}%` } },
          { '$address.name2$': { [Op.iLike]: `%${query}%` } },
          { '$address.street$': { [Op.iLike]: `%${query}%` } },
          { '$address.zip$': { [Op.iLike]: `%${query}%` } },
          { '$address.city$': { [Op.iLike]: `%${query}%` } },
          { '$address.country$': { [Op.iLike]: `%${query}%` } },
          { '$address.phoneNumber$': { [Op.iLike]: `%${query}%` } },
          { '$address.email$': { [Op.iLike]: `%${query}%` } },
        ],
      };
    }
    const clients = await this.clients.findAll(args);
    return clients;
  }

  async findById(id: number) {
    const client = await this.clients.findByPk(id, {
      include: [
        {
          model: Address,
        },
        {
          model: Mission,
          include: [
            {
              model: Coworker,
              include: [
                { model: Address, attributes: ['name', 'phoneNumber'] },
                {
                  model: CoworkerQualification,
                  include: [{ model: QualificationType }],
                },
              ],
            },
            { model: Pest },
            { model: ServiceReports },
          ],
        },
        {
          model: Note,
        },
        {
          model: ClientDocument,
          include: [
            {
              model: File,
              attributes: ['fileName'],
            },
          ],
        },
      ],
    });
    if (!client) {
      throw new NotFoundException('Kunde wurde nicht gefunden.');
    }
    return client;
  }

  async search(input: string) {
    const clients = await this.clients.findAll({
      where: {
        address: {
          name: ':search',
          name2: ':search',
          city: ':search',
          street: ':search',
          country: ':search',
          email: ':search',
          phoneNumber: ':search',
          zip: ':search',
        },
      },
      replacements: {
        search: `%${input}%`,
      },
    });
    return clients;
  }

  async create(data: Client) {
    const client = await this.clients.create(data);
    return client;
  }

  async update(id: number, data: Partial<Client>) {
    const client = await this.findById(id);
    return client.update(data);
  }
}
