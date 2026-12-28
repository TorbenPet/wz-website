import { MissionStatus, MissionType } from "./types/mission.types";

export { cn } from "cn";

export const formatDate = (input: string | Date) => {
  const date = new Date(input);
  return date.toLocaleDateString("de-DE", { dateStyle: "medium" });
};

export const translateMissionStatus = (status: MissionStatus) => {
  switch (status) {
    case MissionStatus.SCHEDULED:
      return "Geplant";
    case MissionStatus.CANCELLED:
      return "Abgebrochen";
    case MissionStatus.COMPLETED:
      return "Abgeschlossen";
    default:
      return "Unbekannter Status";
  }
};

export const translateMissionType = (type: MissionType) => {
  switch (type) {
    case MissionType.MONITORING:
      return "Monitoring";
    case MissionType.SINGLE_REQUEST:
      return "Einzelauftrag";
  }
};
