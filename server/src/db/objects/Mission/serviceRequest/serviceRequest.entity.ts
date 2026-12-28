import { Column, DataType, Table } from 'sequelize-typescript';
import { BaseEntity } from 'src/db/util/base.entity';
import { ServiceRequestStatus } from 'src/util/types/types';

@Table({
  timestamps: true,
})
export default class ServiceRequest extends BaseEntity<ServiceRequest> {
  @Column({
    type: DataType.TEXT,
  })
  declare customerName: string;

  @Column({
    type: DataType.TEXT,
  })
  declare street: string;

  @Column({
    type: DataType.TEXT,
  })
  declare city: string;

  @Column({
    type: DataType.TEXT,
  })
  declare zip: string;

  @Column({
    type: DataType.TEXT,
  })
  declare email: string;

  @Column({
    type: DataType.TEXT,
  })
  declare phoneNumber: string;

  @Column({
    type: DataType.TEXT,
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
  })
  declare description: string;

  @Column({
    type: DataType.ENUM(...Object.values(ServiceRequestStatus)),
  })
  declare status: ServiceRequestStatus;
}
