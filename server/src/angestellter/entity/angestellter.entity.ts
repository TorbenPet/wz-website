import {
  Table,
  Column,
  Model,
  PrimaryKey,
  AutoIncrement,
  DataType,
  Default,
  CreatedAt,
  HasOne,
} from 'sequelize-typescript';
import UserAcc from 'src/user/user.entity';

@Table({
  tableName: 'angestellter',
  timestamps: false,
})
export class Angestellter extends Model<Angestellter> {
  @CreatedAt
  @Default(DataType.NOW)
  @Column(DataType.DATE)
  declare created_at?: Date;

  @Column(DataType.INTEGER)
  declare pid?: number;

  @Column(DataType.STRING(10))
  declare titel?: string;

  @Column(DataType.STRING(50))
  declare prefix?: string;

  @Column(DataType.STRING(50))
  declare suffix?: string;

  @Column(DataType.STRING(100))
  declare name?: string;

  @Column(DataType.STRING(100))
  declare vorname?: string;

  @Column(DataType.DATE)
  declare geburtsdatum?: Date;

  @Column(DataType.STRING(1))
  declare geschlecht?: string;

  @PrimaryKey
  @Column(DataType.INTEGER)
  declare id?: number;

  @Column(DataType.INTEGER)
  declare standort?: number;

  @Column(DataType.FLOAT)
  declare urlaubstage?: number;

  @HasOne(() => UserAcc, {
    foreignKey: 'angestellter',
    sourceKey: 'id',
  })
  userAcc: UserAcc;
}
