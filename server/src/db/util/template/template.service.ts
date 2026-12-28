import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';

@Injectable()
export class TemplateService {
  constructor(
    @InjectConnection('oracle')
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
  ) {}
}
