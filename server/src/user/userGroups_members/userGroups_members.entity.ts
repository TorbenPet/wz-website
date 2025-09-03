import {
  Model,
  Column,
  DataType,
  Table,
  BelongsTo,
} from 'sequelize-typescript';
import UserGroup from '../userGroup/userGroup.entity';
import UserAcc from '../user.entity';

interface CreateUserGroupMembers {
  useraccsId: number;
  usergroupId: number;
}

@Table({
  tableName: 'usergroups_members',
  timestamps: false,
})
export default class UserGroupMembers extends Model<
  UserGroupMembers,
  CreateUserGroupMembers
> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.INTEGER,
    field: 'useraccs',
  })
  declare useraccsId: number;

  @BelongsTo(() => UserAcc, {
    foreignKey: 'useraccsId',
    targetKey: 'id',
  })
  userAcc: UserAcc;

  @Column({
    type: DataType.INTEGER,
    field: 'usergroup',
  })
  declare usergroupId: number;

  @BelongsTo(() => UserGroup, {
    foreignKey: 'usergroupId',
    targetKey: 'id',
  })
  usergroup: UserGroup;
}
