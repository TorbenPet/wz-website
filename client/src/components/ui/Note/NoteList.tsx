import { Note } from "@/lib/types/note.types";
import { FC, useState } from "react";
import { Button } from "../button";
import { SquarePen } from "lucide-react";
import { formatDate } from "@/lib/utils";
import NoteCreator from "./NoteCreator";

interface NoteListProps {
  notes: Note[];
  clientId?: number;
  missionId?: number;
}

export const NoteList: FC<NoteListProps> = ({ notes, clientId, missionId }) => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="flex flex-col gap-2">
      <Button variant={"ghost"} onClick={() => setOpen(true)}>
        <SquarePen />
        Notiz hinzufügen
      </Button>
      <NoteCreator
        clientId={clientId}
        missionId={missionId}
        open={open}
        setOpen={setOpen}
      />
      {notes.map((n) => (
        <NoteItem key={n.id} note={n} />
      ))}
    </div>
  );
};

export default NoteList;

interface NoteProps {
  note: Note;
}

const NoteItem: FC<NoteProps> = ({ note }) => {
  return (
    <div className="flex justify-between gap-1 not-last:border-b">
      <span className="font-semibold">{note.note}</span>
      <span className="text-muted-foreground">
        {formatDate(note.createdAt)}
      </span>
    </div>
  );
};
