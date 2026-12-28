import { FC, useCallback, useEffect, useState } from "react";
import { apiUrl } from "@/lib/routes";
import EasyDialog from "../EasyDialog/EasyDialog";
import LabeledInput from "../Labeled/LabeledInput";
import { Button } from "../button";
import { Plus } from "lucide-react";
import { toast } from "../toast";

interface CreatorProps {
  clientId?: number;
  missionId?: number;
  open: boolean;
  setOpen: (bool: boolean) => void;
}

const NoteCreator: FC<CreatorProps> = ({
  clientId,
  missionId,
  open,
  setOpen,
}) => {
  const [note, setNote] = useState<string>("");
  const [error, setError] = useState<string | undefined>();

  const handleSubmit = useCallback(async () => {
    try {
      const res = await fetch(apiUrl("/note"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clientId,
          missionId,
          note,
        }),
      });
      if (!res.ok) {
        toast.add({
          title: "Es ist ein Fehler bei der Verarbeitung aufgetreten.",
        });
        return;
      }
      toast.add({ title: "Die Notiz wurde erstellt." });
    } catch (err) {
      toast.add({
        title: "Es ist ein Fehler bei der Übertragung aufgetreten.",
      });
      console.log(err);
    }
  }, [clientId, missionId, note]);

  useEffect(() => {
    if (!missionId && !clientId) {
      toast.add({
        title:
          "Es ist ein Fehler in der Komponente aufgetreten. Bitte die Seite neuladen.",
      });
      setError(
        "Die Komponente ist falsch konfiguriert. Bitte die Seite neuladen.",
      );
    }
  }, [missionId, clientId]);

  return (
    <EasyDialog open={open} setOpen={setOpen} className="sm:max-w-xl">
      <div className="flex flex-col gap-1">
        <LabeledInput
          label="Notiz"
          value={note}
          disabled={!!error}
          placeholder="Notiz eintragen..."
          onChange={(e) => setNote(e.target.value)}
        />
        {error && (
          <div
            className={"bg-red-100 border-red-400 border rounded-xl py-2 px-6"}
          >
            <span>{error}</span>
          </div>
        )}
        <Button variant={"success"} disabled={!!error} onClick={handleSubmit}>
          <Plus /> Hinzufügen
        </Button>
      </div>
    </EasyDialog>
  );
};

export default NoteCreator;
