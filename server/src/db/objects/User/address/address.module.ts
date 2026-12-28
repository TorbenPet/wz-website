import { Module } from '@nestjs/common';
import { AddressController } from './address.controller';
import { AddressService } from './address.service';
import { SequelizeModule } from '@nestjs/sequelize';
import Address from './address.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [AddressController],
  providers: [AddressService],

  imports: [SequelizeModule.forFeature([Address]), AuthModule],
  exports: [AddressService],
})
export class AddressModule {}
