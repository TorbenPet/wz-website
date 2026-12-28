import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ClientSelect = () => {
  const items = [
    {
      value: "1",
      label: "Mustermann GmbH.",
    },
    {
      value: "2",
      label: "Walter Billaui",
    },
    {
      value: "3",
      label: "Mister Fitner",
    },
  ];

  return (
    <Select items={items}>
      <SelectTrigger>
        <SelectValue placeholder="Kunden auswählen..."></SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default ClientSelect;
