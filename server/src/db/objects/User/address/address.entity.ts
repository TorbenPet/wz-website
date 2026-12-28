import { Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';

@Table({
  timestamps: true,
})
export default class Address extends BaseEntity<Address> {
  @Column({
    type: DataType.TEXT,
  })
  declare name: string;

  @Column({
    type: DataType.TEXT,
  })
  declare name2: string;

  @Column({
    type: DataType.TEXT,
  })
  declare street: string;

  @Column({
    type: DataType.TEXT,
  })
  declare zip: string;

  @Column({
    type: DataType.TEXT,
  })
  declare city: string;

  @Column({
    type: DataType.TEXT,
  })
  declare country: string;

  @Column({
    type: DataType.TEXT,
  })
  declare email: string;

  @Column({
    type: DataType.TEXT,
  })
  declare phoneNumber: string;
}
