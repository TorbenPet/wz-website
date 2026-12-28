import {
  AllowNull,
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  HasMany,
  Table,
} from 'sequelize-typescript';
import Pest from 'src/db/objects/Misc/pest/pest.entity';
import ServiceRequest from '../serviceRequest/serviceRequest.entity';
import Client from 'src/db/objects/User/client/client.entity';
import { MissionStatus, MissionType } from 'src/util/types/types';
import Coworker from 'src/db/objects/User/coworker/coworker.entity';
import { BaseEntity } from 'src/db/util/base.entity';
import Note from '../../Misc/note/note.entity';
import MissionCoworker from './mission_coworker.entity';
import ServiceReports from '../../Files/serviceReports/serviceReports.entity';
import { CreateMissionDto } from './dtos/CreateMissionDto';

@Table({
  timestamps: true,
})
export default class Mission extends BaseEntity<Mission> {
  @Column({
    type: DataType.TEXT,
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
  })
  declare description: string;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare requestedDate?: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare scheduledDate?: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare missionDate?: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare reportedDate?: Date | null;

  @Column({
    type: DataType.INTEGER,
  })
  declare clientId: number;

  @BelongsTo(() => Client, {
    foreignKey: 'clientId',
    targetKey: 'id',
  })
  declare client: Client;

  @HasMany(() => ServiceReports, {
    sourceKey: 'id',
    foreignKey: 'missionId',
  })
  declare serviceReports: ServiceReports[];

  @Column({
    type: DataType.INTEGER,
  })
  declare serviceRequestId: number | null;

  @BelongsTo(() => ServiceRequest, {
    foreignKey: 'serviceRequestId',
    targetKey: 'id',
  })
  declare serviceRequest: ServiceRequest;

  @BelongsToMany(() => Coworker, () => MissionCoworker)
  declare coworkers: Coworker[];

  @Column({
    type: DataType.INTEGER,
  })
  declare pestTypeId: number;

  @BelongsTo(() => Pest, {
    foreignKey: 'pestTypeId',
    targetKey: 'id',
  })
  declare pestType: Pest;

  @Column({
    type: DataType.ENUM(...Object.values(MissionType)),
  })
  declare missionType: MissionType;

  @Column({
    type: DataType.ENUM(...Object.values(MissionStatus)),
  })
  declare status: MissionStatus;

  @HasMany(() => Note, {
    foreignKey: 'missionId',
    sourceKey: 'id',
  })
  declare notes: Note[];
}
