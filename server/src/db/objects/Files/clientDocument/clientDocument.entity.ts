import { BelongsTo, Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import { ClientDocumentType } from 'src/util/types/types';
import File from '../File/entity/file.entity';
import Client from '../../User/client/client.entity';

@Table({
  timestamps: true,
})
export default class ClientDocument extends BaseEntity<ClientDocument> {
  @Column({
    type: DataType.INTEGER,
  })
  declare clientId: number;

  @BelongsTo(() => Client, {
    targetKey: 'id',
    foreignKey: 'clientId',
  })
  declare Client: Client;

  @Column({
    type: DataType.INTEGER,
  })
  declare fileId: number;

  @BelongsTo(() => File, {
    foreignKey: 'fileId',
    targetKey: 'id',
  })
  declare file: File;

  @Column({
    type: DataType.ENUM(...Object.values(ClientDocumentType)),
  })
  declare documentType: ClientDocumentType;
}
