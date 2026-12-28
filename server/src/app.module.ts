import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { getEnvFilePath } from './util/helper';
import { DatabaseModule } from './db/setup/db.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { ClientModule } from './db/objects/User/client/client.module';
import { CoworkerModule } from './db/objects/User/coworker/coworker.module';
import { AddressModule } from './db/objects/User/address/address.module';
import { MissionModule } from './db/objects/Mission/mission/mission.module';
import { PestModule } from './db/objects/Misc/pest/pest.module';
import { NoteModule } from './db/objects/Misc/note/note.module';
import { FileModule } from './db/objects/Files/File/file.module';
import { QualificationModule } from './db/objects/Files/Qualification/qualification.module';
import { ClientDocumentModule } from './db/objects/Files/clientDocument/clientDocument.module';
import { ServiceReportsModule } from './db/objects/Files/serviceReports/serviceReports.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: getEnvFilePath(),
      isGlobal: true,
    }),
    SequelizeModule.forFeature([]),
    DatabaseModule,
    AuthModule,
    ClientModule,
    CoworkerModule,
    AddressModule,
    MissionModule,
    PestModule,
    NoteModule,
    FileModule,
    QualificationModule,
    ClientDocumentModule,
    ServiceReportsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
