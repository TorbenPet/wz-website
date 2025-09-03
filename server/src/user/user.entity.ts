import {
  Model,
  Column,
  DataType,
  Table,
  HasOne,
  HasMany,
  BelongsTo,
  BelongsToMany,
} from 'sequelize-typescript';
import UserGroupMembers from './userGroups_members/userGroups_members.entity';
import UserGroup from './userGroup/userGroup.entity';
import { Angestellter } from 'src/angestellter/entity/angestellter.entity';

@Table({
  tableName: 'useraccs',
  timestamps: false,
  defaultScope: {
    attributes: { exclude: ['password', 'salt'] },
  },
})
export default class UserAcc extends Model<UserAcc> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.DATE,
    field: 'created_at',
  })
  declare createdAt: any;

  @Column({
    type: DataType.TEXT,
  })
  declare acc: string;

  @Column({
    type: DataType.TEXT,
  })
  declare password: string;

  @Column({
    type: DataType.INTEGER,
    field: 'lastclient',
  })
  declare lastClient: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  declare admin: boolean;

  @Column({
    type: DataType.INTEGER,
  })
  declare angestellter: number;

  @Column({
    type: DataType.INTEGER,
    field: 'reihenfolge',
  })
  declare orderNum: number;

  @Column({
    type: DataType.BOOLEAN,
  })
  declare active: boolean;

  @HasMany(() => UserGroupMembers, {
    foreignKey: 'useraccsId',
    sourceKey: 'id',
  })
  userGroupMember: UserGroupMembers[];

  @BelongsToMany(() => UserGroup, {
    through: () => UserGroupMembers,
    foreignKey: 'useraccsId',
    otherKey: 'usergroupId',
  })
  userGroups: UserGroup[];

  @BelongsTo(() => Angestellter, {
    foreignKey: 'angestellter',
    targetKey: 'id',
  })
  angestellterObj: Angestellter;
}
