import { FC } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";
import { MissionType } from "../../../lib/types/mission.types";
import { translateMissionType } from "@/lib/utils";

interface Props {
  value?: MissionType | null;
  defaultValue?: MissionType;
  onValueChange?: (value: MissionType | null) => void;
}

const MissionTypeSelect: FC<Props> = ({
  value,
  defaultValue,
  onValueChange,
}) => {
  return (
    <Select
      value={value}
      defaultValue={defaultValue}
      onValueChange={(nextValue) =>
        onValueChange?.(nextValue as MissionType | null)
      }
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Auftragstyp">
          {value && translateMissionType(value)}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value={MissionType.SINGLE_REQUEST}>
            Einzelauftrag
          </SelectItem>
          <SelectItem value={MissionType.MONITORING}>Monitoring</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default MissionTypeSelect;
