import { BelongsTo, Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import Coworker from 'src/db/objects/User/coworker/coworker.entity';
import QualificationType from './qualificationType.entity';
import File from '../../File/entity/file.entity';

@Table({
  timestamps: true,
})
export default class CoworkerQualification extends BaseEntity<CoworkerQualification> {
  @Column({
    type: DataType.INTEGER,
  })
  declare coworkerId: number;

  @BelongsTo(() => Coworker, {
    foreignKey: 'coworkerId',
    targetKey: 'id',
  })
  declare coworker: Coworker;

  @Column({
    type: DataType.INTEGER,
  })
  declare qualificationId: number;

  @BelongsTo(() => QualificationType, {
    foreignKey: 'qualificationId',
    targetKey: 'id',
  })
  declare qualification: QualificationType;

  @Column({
    type: DataType.DATE,
  })
  declare issueDate: Date;

  @Column({
    type: DataType.DATE,
  })
  declare expirationDate: Date;

  @Column({
    type: DataType.INTEGER,
  })
  declare fileId: number;

  @BelongsTo(() => File, {
    foreignKey: 'fileId',
    targetKey: 'id',
  })
  declare file: File;
}
