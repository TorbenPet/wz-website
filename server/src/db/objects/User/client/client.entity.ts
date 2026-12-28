import {
  BelongsTo,
  Column,
  DataType,
  HasMany,
  Table,
} from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import Note from 'src/db/objects/Misc/note/note.entity';
import Address from '../address/address.entity';
import LoginData from '../loginData/loginData.entity';
import Mission from 'src/db/objects/Mission/mission/mission.entity';
import ClientDocument from '../../Files/clientDocument/clientDocument.entity';

@Table({
  timestamps: true,
})
export default class Client extends BaseEntity<Client> {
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

  @HasMany(() => Mission, {
    foreignKey: 'clientId',
    sourceKey: 'id',
  })
  declare missions: Mission[];

  @HasMany(() => Note, {
    foreignKey: 'clientId',
    sourceKey: 'id',
  })
  declare notes: Note[];

  @HasMany(() => ClientDocument, {
    sourceKey: 'id',
    foreignKey: 'clientId',
  })
  declare documents: ClientDocument[];
}
