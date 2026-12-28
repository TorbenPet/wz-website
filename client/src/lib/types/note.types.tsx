import { BaseType } from "../types";
import { Mission } from "./mission.types";
import { Client } from "./user";

export type Note = BaseType & {
  clientId?: number;
  client?: Client;
  missionId?: number;
  mission?: Mission;
  note: string;
};
