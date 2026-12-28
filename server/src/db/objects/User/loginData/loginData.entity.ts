import { Column, DataType, HasOne, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import Coworker from '../coworker/coworker.entity';
import Client from '../client/client.entity';

@Table({
  timestamps: true,
})
export default class LoginData extends BaseEntity<LoginData> {
  @Column({
    type: DataType.TEXT,
    unique: true,
  })
  declare username: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare hash: string | null;

  @Column({
    type: DataType.DATE,
    defaultValue: DataType.NOW,
  })
  declare lastLogin: Date;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  declare isActive: boolean;

  @HasOne(() => Coworker, {
    foreignKey: 'loginDataId',
    sourceKey: 'id',
  })
  declare coworker?: Coworker;

  @HasOne(() => Client, {
    foreignKey: 'loginDataId',
    sourceKey: 'id',
  })
  declare client?: Client;
}
