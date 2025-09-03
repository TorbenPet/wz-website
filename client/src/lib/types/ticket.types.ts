export enum TicketStatus {
  Offen = "Offen",
  Wartend = "Wartend",
  Geschlossen = "Geschlossen",
}

export enum TicketType {
  Frage = "Frage",
  Problem = "Problem",
  Ruckruf = "Ruckruf",
  Angebotsanfrage = "Angebotsanfrage",
  Angebotsbestaetigung = "Angebotsbestaetigung",
  SnapDoc = "SnapDoc",
}

export enum TicketVisibility {
  PUBLIC = "PUBLIC",
  EXCLUSIVE = "EXCLUSIVE",
  SECRET = "SECRET",
}

export type TicketCreationArgs = {
  title: string;
  currentStatus: TicketStatus;
  ticketType: TicketType;
  creatorId: number;
  responsibleId: number;
  targetId: number;
  priorityId: TicketPriorityLevel;
  message: string;
  followerIds: number[];
  keywords: number[];
  visibility: TicketVisibility;
};

export enum TicketPriorityLevel {
  DRINGEND = 2,
  HOCH = 3,
  NORMAL = 4,
}

export type ChangeableTicketCreationArgs = Omit<
  TicketCreationArgs,
  "currentStatus" | "creatorId" | "keywords"
>;
