import { BelongsTo, Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import Coworker from 'src/db/objects/User/coworker/coworker.entity';

@Table({
  timestamps: true,
})
export default class QualificationType extends BaseEntity<QualificationType> {
  @Column({
    type: DataType.TEXT,
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
  })
  declare description: string;
}
