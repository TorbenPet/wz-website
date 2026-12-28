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
  tableName: 'auth_sessions',
  timestamps: true,
})
export default class AuthSession extends BaseEntity<AuthSession> {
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
    type: DataType.DATE,
    allowNull: false,
  })
  declare expiresAt: Date;
}
