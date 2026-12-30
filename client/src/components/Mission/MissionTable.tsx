import { MissionDisplay } from "@/lib/types/mission.types";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { FC, useState } from "react";
import { formatDate } from "@/lib/utils";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";
import MissionDialog from "./MissionDialog";

interface Props {
  headerTitle?: string;
  caption?: string;
  missions: MissionDisplay[];
  admin?: boolean;
}

const MissionTable: FC<Props> = ({ missions, caption, headerTitle, admin }) => {
  return (
    <div className="w-full min-w-0">
      {headerTitle && <span className="font-semibold">{headerTitle}</span>}
      <Table>
        {caption && <TableCaption>{caption}</TableCaption>}
        <TableHeader>
          <TableRow>
            <TableHead>Kunde</TableHead>
            <TableHead>Titel</TableHead>
            <TableHead>Datum</TableHead>
            {admin && <TableHead></TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {missions.map((m) => (
            <MissionRow key={m.id} mission={m} admin={admin} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default MissionTable;

interface RowProps {
  mission: MissionDisplay;
  admin?: boolean;
}

const MissionRow: FC<RowProps> = ({ mission, admin }) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <>
      <TableRow
        className={"cursor-pointer"}
        onClick={() => {
          setOpen(true);
        }}
      >
        <TableCell>{mission.clientId}</TableCell>
        <TableCell>{mission.title}</TableCell>
        <TableCell>{formatDate(mission.missionDate)}</TableCell>
        {admin && (
          <TableCell>
            <div className="flex justify-end gap-1 items-center">
              <Button variant={"destructive"}>
                <Trash2 />
              </Button>
            </div>
          </TableCell>
        )}
      </TableRow>
      <MissionDialog mission={mission} open={open} setOpen={setOpen} />
    </>
  );
};
