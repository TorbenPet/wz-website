import {
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  HasMany,
  Table,
} from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import Address from '../address/address.entity';
import LoginData from '../loginData/loginData.entity';
import Mission from 'src/db/objects/Mission/mission/mission.entity';
import MissionCoworker from '../../Mission/mission/mission_coworker.entity';
import CoworkerQualification from '../../Files/Qualification/entity/coworkerQualification.entity';

@Table({
  timestamps: true,
})
export default class Coworker extends BaseEntity<Coworker> {
  @Column({
    type: DataType.INTEGER,
  })
  declare addressId: number;

  @BelongsTo(() => Address, {
    foreignKey: 'addressId',
    targetKey: 'id',
  })
  declare address: Address;

  @Column({
    type: DataType.INTEGER,
    unique: true,
  })
  declare loginDataId: number;

  @BelongsTo(() => LoginData, {
    foreignKey: 'loginDataId',
    targetKey: 'id',
  })
  declare loginData: LoginData;

  @Column({
    type: DataType.BOOLEAN,
  })
  declare isActive: boolean;

  @BelongsToMany(() => Mission, () => MissionCoworker)
  declare missions: Mission[];

  @HasMany(() => CoworkerQualification, {
    foreignKey: 'coworkerId',
    sourceKey: 'id',
  })
  declare qualifications: CoworkerQualification;
}
