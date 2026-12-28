import { Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';

@Table({
  timestamps: true,
})
export default class PurchaseItem extends BaseEntity<PurchaseItem> {
  @Column({
    type: DataType.INTEGER,
  })
  declare purchaseId: number;

  @Column({
    type: DataType.INTEGER,
  })
  declare inventoryItemId: number;

  @Column({
    type: DataType.INTEGER,
  })
  declare quantity: number;

  @Column({
    type: DataType.INTEGER,
  })
  declare unitPrice: number;

  @Column({
    type: DataType.INTEGER,
  })
  declare remainingQuantity: number;
}
