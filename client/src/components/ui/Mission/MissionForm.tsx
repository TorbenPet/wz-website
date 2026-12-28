import { Mission } from "@/lib/types/mission.types";
import LabeledInput from "../Labeled/LabeledInput";
import MissionTypeSelect from "./MissionTypeSelect";
import { FC } from "react";

interface Props {
  mission: Mission;
  onChange: () => void;
}

const MissionForm: FC<Props> = ({ mission }) => {
  return (
    <div className="flex flex-col gap-1">
      <LabeledInput label="Titel" value={mission.title} />
      <LabeledInput label="Beschreibung" value={mission.description} />
      <LabeledInput
        type={"date"}
        label="Auftragsdatum"
        value={mission.missionDate.toISOString()}
      />
      <LabeledInput label="Mitarbeiter" />
      <LabeledInput label="Schädlingstyp" />
      <MissionTypeSelect value={mission.missionType} />
    </div>
  );
};

export default MissionForm;
