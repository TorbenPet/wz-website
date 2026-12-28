import { BaseType, DBFile } from "../types";
import { Address } from "./address.types";
import { Mission, MissionDisplay } from "./mission.types";
import { Note } from "./note.types";

export type Client = BaseType & {
  addressId: number;
  address: Address;
  missions: Mission[];
  notes: Note[];
  documents: ClientDocument[];
};

export type ClientDocument = BaseType & {
  clientId: number;
  client: Client;
  fileId: number;
  file: DBFile;
  documentType: ClientDocumentType;
};

export type ClientPortalDocument = Pick<
  ClientDocument,
  "id" | "fileId" | "documentType"
> & {
  file: Pick<DBFile, "fileName">;
};

export type ClientPortal = {
  id: number;
  address: Pick<
    Address,
    "name" | "name2" | "street" | "zip" | "city" | "country" | "email" | "phoneNumber"
  > | null;
  missions: MissionDisplay[];
  documents: ClientPortalDocument[];
};

export enum ClientDocumentType {
  SITE_PLAN = "sitePlan",
  SECURITY_DETAILS = "securityDetails",
}

export type Coworker = BaseType & {
  addressId: number;
  address: Address;
  isActive: boolean;
  missions: Mission[];
  qualifications: CoworkerQualification[];
};

export type CoworkerQualification = BaseType & {
  qualificationId: number;
  qualification: QualificationType;
  coworkerId: number;
  coworker: Coworker;
  issueDate: string;
  expirationDate: string;
  fileId: number;
  file: File;
};

export type QualificationType = BaseType & {
  title: string;
  description: string;
};
