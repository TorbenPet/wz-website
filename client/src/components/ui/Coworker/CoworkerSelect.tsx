import { Coworker } from "@/lib/types/user";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select";

const CoworkerSelect = () => {
  const coworkers: Coworker[] = [];

  return (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Mitarbeiter wählen" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {coworkers.map((c) => (
            <SelectItem value={c.id}>{c.address.name}</SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default CoworkerSelect;
