import { Column, ForeignKey, Table } from 'sequelize-typescript';
import Coworker from 'src/db/objects/User/coworker/coworker.entity';
import { BaseEntity } from 'src/db/util/base.entity';
import Mission from './mission.entity';

@Table({
  tableName: 'mission_coworker',
  timestamps: true,
})
export default class MissionCoworker extends BaseEntity<MissionCoworker> {
  @ForeignKey(() => Coworker)
  @Column
  declare coworkerId: number;

  @ForeignKey(() => Mission)
  @Column
  declare missionId: number;
}
