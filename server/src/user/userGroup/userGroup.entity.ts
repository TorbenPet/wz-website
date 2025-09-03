import {
  Model,
  Column,
  DataType,
  Table,
  HasMany,
  HasOne,
  BelongsTo,
  BelongsToMany,
} from 'sequelize-typescript';
import UserGroupMembers from '../userGroups_members/userGroups_members.entity';
import UserAcc from '../user.entity';

@Table({
  tableName: 'usergroups',
  timestamps: false,
})
export default class UserGroup extends Model<UserGroup> {
  @Column({
    type: DataType.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.TEXT,
    field: 'bezeichnung',
  })
  declare title: string;

  @HasMany(() => UserGroupMembers, {
    foreignKey: 'usergroupId',
    sourceKey: 'id',
  })
  members: UserGroupMembers[];

  @BelongsToMany(() => UserAcc, {
    through: () => UserGroupMembers,
    foreignKey: 'usergroupId',
    otherKey: 'useraccsId',
  })
  userAcc: UserAcc[];
}
