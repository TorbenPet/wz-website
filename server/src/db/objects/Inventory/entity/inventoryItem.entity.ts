import { Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';

@Table({
  timestamps: true,
})
export default class InventoryItem extends BaseEntity<InventoryItem> {
  @Column({
    type: DataType.TEXT,
  })
  declare title: string;

  @Column({
    type: DataType.ENUM('piece', 'kg', 'liter'),
  })
  declare unit: string;

  @Column({
    type: DataType.INTEGER,
  })
  declare minimumStock: number;

  @Column({
    type: DataType.INTEGER,
  })
  declare sellingPrice: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  declare isActive: boolean;
}
