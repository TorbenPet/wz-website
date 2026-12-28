import { IsArray, IsDateString, IsNumber, IsString } from 'class-validator';
import { MissionStatus, MissionType } from 'src/util/types/types';

export class CreateMissionDto {
  @IsString()
  declare title: string;

  @IsNumber()
  declare clientId: number;

  @IsString()
  declare description: string;

  @IsArray()
  declare coworkers: number[];

  @IsDateString()
  declare missionDate: string;

  @IsString()
  declare status: MissionStatus;

  @IsString()
  declare missionType: MissionType;

  @IsNumber()
  declare pestTypeId: number;
}
