import { FC, useCallback, useMemo, useState } from "react";
import { apiUrl } from "@/lib/routes";
import EasyDialog from "../ui/EasyDialog/EasyDialog";
import LabeledInput from "../ui/Labeled/LabeledInput";
import PestSelect from "../ui/Pest/PestSelect";
import MissionTypeSelect from "../ui/Mission/MissionTypeSelect";
import { MissionStatus, MissionType } from "@/lib/types/mission.types";
import MissionStatusSelect from "../ui/Mission/MissionStatusSelect";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { toast } from "../ui/toast";
import { Spinner } from "../ui/spinner";

interface Props {
  clientId: number;
  open: boolean;
  setOpen: (bool: boolean) => void;
}

const MissionCreator: FC<Props> = ({ clientId, open, setOpen }) => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [missionDate, setMissionDate] = useState<Date>(new Date());
  const [pestId, setPestId] = useState<string | null>(null);
  const [missionType, setMissionType] = useState<MissionType | null>(
    MissionType.SINGLE_REQUEST,
  );
  const [missionStatus, setMissionStatus] = useState<MissionStatus | null>(
    MissionStatus.SCHEDULED,
  );
  const [loading, setLoading] = useState<boolean>(false);

  const transformedMissionDate = useMemo(() => {
    const localDate = [
      missionDate.getFullYear(),
      String(missionDate.getMonth() + 1).padStart(2, "0"),
      String(missionDate.getDate()).padStart(2, "0"),
    ].join("-");
    return localDate;
  }, [missionDate]);

  const validate = useCallback(() => {
    if (title.trim() === "") {
      toast.add({ title: "Bitte einen Titel eingeben." });
      return false;
    }
    if (!pestId) {
      toast.add({ title: "Bitte einen Schädlingstypen wählen." });
      return false;
    }
    return true;
  }, [title, pestId]);

  const handleSubmit = useCallback(async () => {
    setLoading(true);
    if (!validate()) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(apiUrl("/mission"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          clientId,
          description,
          missionDate,
          pestTypeId: pestId ? parseInt(pestId) : 1,
          missionType,
          status: missionStatus,
          coworkers: [1],
        }),
      });
      if (!res.ok) {
        toast.add({
          title: "Es ist ein Fehler bei der Verarbeitung aufgetreten.",
        });
        console.log("res: ", res);
        return;
      }
      toast.add({ title: "Auftrag wurde angelegt." });
    } catch (err) {
      toast.add({
        title: "Es ist ein Fehler bei der Verarbeitung aufgetreten.",
      });
      console.log("Err: ", err);
    } finally {
      setLoading(false);
    }
  }, [title, description, missionDate, pestId, missionType, missionStatus]);

  return (
    <EasyDialog open={open} setOpen={setOpen} className="sm:max-w-xl">
      <div className="flex flex-col gap-2 px-4">
        <span className="text-xl font-bold">Auftrag anlegen</span>
        <LabeledInput
          label={"Titel"}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <LabeledInput
          label={"Beschreibung"}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <LabeledInput
          label={"Auftragsdatum"}
          type={"date"}
          value={transformedMissionDate}
          onChange={(e) => setMissionDate(new Date(e.target.value))}
        />
        <div className="flex flex-col gap-1">
          <Label>Schädlingstyp</Label>
          <PestSelect pest={pestId} setPest={setPestId} />
        </div>
        <div className="flex flex-col gap-1">
          <Label>Missionstyp</Label>
          <MissionTypeSelect
            value={missionType}
            onValueChange={setMissionType}
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label>Missionsstatus</Label>
          <MissionStatusSelect
            value={missionStatus}
            onValueChange={setMissionStatus}
          />
        </div>
        <Button variant={"success"} disabled={loading} onClick={handleSubmit}>
          {loading ? (
            <>
              <Spinner />
              Warten...
            </>
          ) : (
            <>
              <Plus /> Hinzufügen
            </>
          )}
        </Button>
      </div>
    </EasyDialog>
  );
};

export default MissionCreator;
