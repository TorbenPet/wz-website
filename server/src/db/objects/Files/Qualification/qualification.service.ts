import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import CoworkerQualification from './entity/coworkerQualification.entity';
import QualificationType from './entity/qualificationType.entity';

@Injectable()
export class QualificationService {
  constructor(
    @InjectConnection()
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
    @InjectModel(CoworkerQualification)
    private readonly coworkerQualificationModel: typeof CoworkerQualification,
    @InjectModel(QualificationType)
    private readonly qualificationTypeModel: typeof QualificationType,
  ) {}

  async findAllCoworkerQualifications() {
    const coworkerQualifications =
      await this.coworkerQualificationModel.findAll();
    return coworkerQualifications;
  }

  async findCoworkerQualificationById(id: number) {
    const coworkerQualification =
      await this.coworkerQualificationModel.findByPk(id);
    if (!coworkerQualification) {
      throw new NotFoundException('Qualifikation nicht gefunden.');
    }
    return coworkerQualification;
  }

  async createCoworkerQualification(data: CoworkerQualification, file: File) {}

  async updateCoworkerQualification(
    id: number,
    data: Partial<CoworkerQualification>,
  ) {
    const coworkerQualification = await this.coworkerQualificationModel.update(
      data,
      {
        where: { id },
      },
    );
    return coworkerQualification;
  }

  async findAllQualificationTypes() {
    const qualificationTypes = await this.qualificationTypeModel.findAll();
    return qualificationTypes;
  }

  async findQualificationTypeById(id: number) {
    const qualificationType = await this.qualificationTypeModel.findByPk(id);
    if (!qualificationType) {
      throw new NotFoundException('Qualifikationstypen nicht gefunden.');
    }
    return qualificationType;
  }

  async createQualificationType(data: any) {
    const qualificationType = await this.qualificationTypeModel.create();
    return qualificationType;
  }

  async updateQualificationType(id: number, data: Partial<QualificationType>) {
    const qualificationType = await this.qualificationTypeModel.update(data, {
      where: { id },
    });
    return qualificationType;
  }
}
