import { Input } from "@/components/ui/input";
import { Client } from "@/lib/types/user";
import { FC, useEffect, useState } from "react";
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

  useEffect(() => {
    console.log(clientList);
  }, [clientList]);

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
            <ClientItem client={c} setClient={setClient} />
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
    <div
      className="grid grid-cols-[20px_1fr_100px] hover:bg-gray-100 hover:cursor-pointer rounded-md px-4"
      onClick={() => setClient(client)}
    >
      <span>{client.id}</span>
      <span>{client.address.name}</span>
      <span>{client.address.city}</span>
    </div>
  );
};
