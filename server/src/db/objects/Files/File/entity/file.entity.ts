import { BelongsTo, Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';

@Table({
  timestamps: true,
})
export default class File extends BaseEntity<File> {
  @Column({
    type: DataType.TEXT,
  })
  declare path: string;

  @Column({
    type: DataType.TEXT,
  })
  declare fileName: string;
}
