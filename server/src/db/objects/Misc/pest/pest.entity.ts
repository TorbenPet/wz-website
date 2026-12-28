import { Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';

@Table({
  timestamps: true,
})
export default class Pest extends BaseEntity<Pest> {
  @Column({
    type: DataType.TEXT,
  })
  declare name: string;

  @Column({
    type: DataType.TEXT,
  })
  declare description: string;
}
