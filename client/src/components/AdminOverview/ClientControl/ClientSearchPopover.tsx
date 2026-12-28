import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import ClientSearchPanel from "./ClientSearchPanel";
import { Button } from "@/components/ui/button";
import { Client } from "@/lib/types/user";
import { FC, useState } from "react";

interface Props {
  client: Client | undefined;
  setClient: (client: Client) => void;
}

const ClientSearchPopover: FC<Props> = ({ client, setClient }) => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant={"outline"} />}>
        {client ? (
          <div className="grid grid-cols-[20px_1fr_100px]">
            <span>{client.id}</span>
            <span>{client.address.name}</span>
            <span>{client.address.city}</span>
          </div>
        ) : (
          <span>Kunden wählen</span>
        )}
      </PopoverTrigger>
      <PopoverContent className={"max-w-full min-w-[400px]"}>
        <PopoverHeader>
          <PopoverTitle>Kundensuche</PopoverTitle>
        </PopoverHeader>
        <ClientSearchPanel
          client={client}
          setClient={(client) => {
            setClient(client);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
};

export default ClientSearchPopover;
