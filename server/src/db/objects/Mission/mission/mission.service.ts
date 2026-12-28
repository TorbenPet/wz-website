import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import Mission from './mission.entity';
import Client from '../../User/client/client.entity';
import Address from '../../User/address/address.entity';
import Coworker from '../../User/coworker/coworker.entity';
import ServiceReports from '../../Files/serviceReports/serviceReports.entity';
import { CreateMissionDto } from './dtos/CreateMissionDto';
import MissionCoworker from './mission_coworker.entity';

@Injectable()
export class MissionService {
  constructor(
    @InjectConnection()
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
    @InjectModel(Mission)
    private readonly mission: typeof Mission,
    @InjectModel(MissionCoworker)
    private readonly missionCoworker: typeof MissionCoworker,
  ) {}

  async findAll() {
    const missions = await this.mission.findAll({
      include: [
        {
          model: Client,
          include: [
            {
              model: Address,
              attributes: ['name'],
            },
          ],
        },
        {
          model: Coworker,
          include: [
            {
              model: Address,
              attributes: ['name', 'phoneNumber'],
            },
          ],
        },
        {
          model: ServiceReports,
        },
      ],
    });
    return missions;
  }

  async findById(id: number) {
    const mission = await this.mission.findByPk(id);
    if (!mission) {
      throw new NotFoundException('Auftrag nicht gefunden.');
    }
    return mission;
  }

  async create(data: CreateMissionDto) {
    const { coworkers, ...props } = data;
    const mission = await this.mission.create({
      ...props,
      missionDate: new Date(data.missionDate),
    });
    coworkers.map((c) =>
      this.missionCoworker.create({
        missionId: mission.id,
        coworkerId: c,
      }),
    );
    return mission;
  }

  async update(id: number, data: Partial<Mission>) {
    const mission = await this.findById(id);
    return mission.update(data);
  }
}
