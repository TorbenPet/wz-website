import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Table,
} from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import LoginData from '../User/loginData/loginData.entity';

@Table({
  tableName: 'account_invitations',
  timestamps: true,
})
export default class AccountInvitation extends BaseEntity<AccountInvitation> {
  @ForeignKey(() => LoginData)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare loginDataId: number;

  @BelongsTo(() => LoginData, {
    foreignKey: 'loginDataId',
    targetKey: 'id',
  })
  declare loginData: LoginData;

  @Column({
    type: DataType.STRING(64),
    allowNull: false,
    unique: true,
  })
  declare tokenHash: string;

  @Column({
    type: DataType.ENUM('coworker', 'client'),
    allowNull: false,
  })
  declare accountType: 'coworker' | 'client';

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare expiresAt: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare usedAt: Date | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  declare createdByLoginDataId: number | null;
}
