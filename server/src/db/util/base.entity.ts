import { Model, Column, DataType } from 'sequelize-typescript';

export abstract class BaseEntity<T> extends Model<Partial<T>, Partial<T>> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  declare createdBy: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  declare updatedBy: number;
}
