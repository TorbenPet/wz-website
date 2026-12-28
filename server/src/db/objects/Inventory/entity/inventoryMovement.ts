import { Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import { InventoryMovementType } from 'src/util/types/types';

@Table({
  timestamps: true,
})
export default class InventoryMovement extends BaseEntity<InventoryMovement> {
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
  declare missionId: number;

  @Column({
    type: DataType.INTEGER,
  })
  declare purchaseItemId: number;

  @Column({
    type: DataType.INTEGER,
  })
  declare inventoryItemId: number;

  @Column({
    type: DataType.ENUM(...Object.values(InventoryMovementType)),
  })
  declare type: InventoryMovementType;
}
