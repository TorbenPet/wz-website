import { Input } from "@/components/ui/input";
import { Client } from "@/lib/types/user";
import { FC, useState } from "react";
import { useClientList } from "@/hooks/User/useClientList";

interface Props {
  client: Client | undefined;
  setClient: (client: Client) => void;
}

const ClientSearchPanel: FC<Props> = ({ setClient }) => {
  const [page] = useState<number>(0);
  const [pageSize] = useState<number>(10);
  const [input, setInput] = useState<string>("");

  const { data: clientList } = useClientList({ page, pageSize, query: input });

  return (
    <div className="flex flex-col gap-2 border-t py-2">
      <Input
        placeholder="Suche..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div className="flex flex-col gap-1">
        {clientList &&
          clientList.map((c) => (
            <ClientItem key={c.id} client={c} setClient={setClient} />
          ))}
      </div>
    </div>
  );
};

export default ClientSearchPanel;

interface ClientItemProps {
  client: Client;
  setClient: (client: Client) => void;
}

const ClientItem: FC<ClientItemProps> = ({ client, setClient }) => {
  return (
    <button
      type="button"
      className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-md px-3 py-2 text-left hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2"
      onClick={() => setClient(client)}
    >
      <span>{client.id}</span>
      <span className="min-w-0 break-words">
        {client.address.name} <span className="text-muted-foreground">· {client.address.city}</span>
      </span>
    </button>
  );
};
