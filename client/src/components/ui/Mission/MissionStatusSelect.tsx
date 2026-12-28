import { FC } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";
import { MissionStatus } from "../../../lib/types/mission.types";
import { translateMissionStatus } from "@/lib/utils";

interface Props {
  value?: MissionStatus | null;
  defaultValue?: MissionStatus;
  onValueChange?: (value: MissionStatus | null) => void;
}

const MissionStatusSelect: FC<Props> = ({
  value,
  defaultValue,
  onValueChange,
}) => {
  return (
    <Select
      value={value}
      defaultValue={defaultValue}
      onValueChange={(nextValue) =>
        onValueChange?.(nextValue as MissionStatus | null)
      }
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Auftragsstatus">
          {value && translateMissionStatus(value)}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value={MissionStatus.SCHEDULED}>Geplant</SelectItem>
          <SelectItem value={MissionStatus.COMPLETED}>Abgeschlossen</SelectItem>
          <SelectItem value={MissionStatus.CANCELLED}>Abgebrochen</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default MissionStatusSelect;
