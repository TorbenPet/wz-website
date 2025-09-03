export enum TicketStatus {
  Offen = "Offen",
  Wartend = "Wartend",
  Geschlossen = "Geschlossen",
}

export enum TicketType {
  Frage = "Frage",
  Vorfall = "Vorfall",
  Problem = "Problem",
  Aufgabe = "Aufgabe",
  Praxisstillstand = "Praxisstillstand",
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
  FRIST = 1,
  DRINGEND = 2,
  HOCH = 3,
  NORMAL = 4,
  NIEDRIG = 5,
  ALARM = 6,
}

export type ChangeableTicketCreationArgs = Omit<
  TicketCreationArgs,
  "currentStatus" | "creatorId" | "keywords"
>;
