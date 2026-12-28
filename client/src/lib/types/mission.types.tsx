import { BaseType } from "../types";
import { Pest } from "./pest.types";
import { Client, Coworker } from "./user";

export type Mission = BaseType & {
  title: string;
  description: string;
  requestedDate: Date;
  scheduledDate: Date;
  missionDate: Date;
  reportedDate: Date;
  clientId: number;
  client: Client;
  serviceReportId: number;
  serviceRequestId?: number;
  serviceRequest: ServiceRequest;
  serviceReports: ServiceReport[];
  coworkers: Coworker[];
  pestTypeId: number;
  pestType: Pest;
  missionType: MissionType;
  status: MissionStatus;
};

export type MissionDisplay = Pick<
  Mission,
  "id" | "title" | "description" | "clientId" | "missionDate" | "status"
> & {
  pestType: Pick<Pest, "name"> | null;
  serviceReports: ServiceReportDisplay[];
  coworkers?: Coworker[];
};

export type ServiceReport = BaseType & {
  missionId: number;
  fileId: number;
};

export type ServiceReportDisplay = Pick<
  ServiceReport,
  "id" | "fileId" | "createdAt"
>;

type ServiceRequest = {};

export enum MissionType {
  SINGLE_REQUEST = "singleRequest",
  MONITORING = "monitoring",
}

export enum MissionStatus {
  SCHEDULED = "scheduled",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}
