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
      <PopoverTrigger render={<Button variant="outline" className="max-w-full" />}>
        {client ? (
          <span className="truncate">
            {client.id} · {client.address.name} · {client.address.city}
          </span>
        ) : (
          <span>Kunden wählen</span>
        )}
      </PopoverTrigger>
      <PopoverContent className="max-h-[min(24rem,var(--available-height))] w-[min(400px,calc(100vw-2rem))] overflow-y-auto">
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
