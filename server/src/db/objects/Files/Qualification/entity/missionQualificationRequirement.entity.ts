import { BelongsTo, Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import QualificationType from './qualificationType.entity';
import Mission from 'src/db/objects/Mission/mission/mission.entity';

@Table({
  timestamps: true,
})
export default class MissionQualificationRequirement extends BaseEntity<MissionQualificationRequirement> {
  @Column({
    type: DataType.INTEGER,
  })
  declare missionId: number;

  @Column({
    type: DataType.INTEGER,
  })
  declare qualificationId: number;

  @BelongsTo(() => QualificationType, {
    foreignKey: 'qualificationId',
    targetKey: 'id',
  })
  declare qualification: QualificationType;

  @BelongsTo(() => Mission, {
    foreignKey: 'missionId',
    targetKey: 'id',
  })
  declare mission: Mission;
}
