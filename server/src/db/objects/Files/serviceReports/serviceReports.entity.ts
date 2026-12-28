import { BelongsTo, Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import File from '../File/entity/file.entity';

@Table({
  timestamps: true,
})
export default class ServiceReports extends BaseEntity<ServiceReports> {
  @Column({
    type: DataType.INTEGER,
  })
  declare missionId: number;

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
