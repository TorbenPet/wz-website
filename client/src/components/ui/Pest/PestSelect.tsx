import { usePestTypes } from "@/hooks/Misc/usePestTypes";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";
import { Spinner } from "../spinner";
import { FC } from "react";

interface Props {
  pest: string | null;
  setPest: (pest: string | null) => void;
}

const PestSelect: FC<Props> = ({ pest, setPest }) => {
  const { data, isLoading } = usePestTypes();

  return (
    <Select value={pest} onValueChange={setPest}>
      <SelectTrigger className={"w-full"}>
        <SelectValue placeholder={"Schädlingstyp"}>
          {data && pest && data.find((p) => p.id == parseInt(pest))?.name}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {isLoading && (
          <div className="flex justify-center">
            <Spinner />
          </div>
        )}
        <SelectGroup>
          {data?.map((p) => (
            <SelectItem key={p.id} value={p.id}>
              {p.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default PestSelect;
