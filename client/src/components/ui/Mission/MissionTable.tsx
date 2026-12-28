import { Mission } from "@/lib/types/mission.types";
import { FC } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table";

export interface MissionTableProps {
  missions: Mission[];
}

export const MissionTable: FC<MissionTableProps> = ({ missions }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Titel</TableHead>
          <TableHead>Auftragsdatum</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Mitarbeiter</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {missions.map((m) => (
          <MissionRow mission={m} />
        ))}
      </TableBody>
    </Table>
  );
};

interface MissionRowProps {
  mission: Mission;
}

const MissionRow: FC<MissionRowProps> = ({ mission }) => {
  return (
    <TableRow>
      <TableCell>{mission.title}</TableCell>
      <TableCell>{new Date(mission.missionDate).toISOString()}</TableCell>
      <TableCell>{mission.status}</TableCell>
      <TableCell>{"MW, TP"}</TableCell>
    </TableRow>
  );
};
