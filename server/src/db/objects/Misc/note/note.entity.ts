import { BelongsTo, Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import LoginData from 'src/db/objects/User/loginData/loginData.entity';
import Client from '../../User/client/client.entity';
import Mission from '../../Mission/mission/mission.entity';

@Table({
  timestamps: true,
})
export default class Note extends BaseEntity<Note> {
  @Column({
    type: DataType.INTEGER,
  })
  declare clientId?: number;

  @BelongsTo(() => Client, {
    foreignKey: 'clientId',
    targetKey: 'id',
  })
  declare client?: Client;

  @Column({
    type: DataType.INTEGER,
  })
  declare missionId?: number;

  @BelongsTo(() => Mission, {
    foreignKey: 'missionId',
    targetKey: 'id',
  })
  declare mission?: Mission;

  @Column({
    type: DataType.TEXT,
  })
  declare note: string;
}
