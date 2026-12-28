import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { FC } from "react";

interface Props {}

const ClientTable: FC<Props> = () => {
  const dummyClients = [
    { name: "Musterfirma GmbH", customerSince: "01.01.2020" },
    { name: "Beispiel AG", customerSince: "15.03.2019" },
    { name: "Demo & Co. KG", customerSince: "10.07.2021" },
  ];

  return (
    <Table>
      <TableCaption>Kunden</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Kunde seit</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dummyClients.map((client, index) => (
          <ClientRow
            key={index}
            name={client.name}
            customerSince={client.customerSince}
          />
        ))}
      </TableBody>
    </Table>
  );
};

export default ClientTable;

interface ClientRowProps {
  name: string;
  customerSince: string;
}

const ClientRow: FC<ClientRowProps> = ({ name, customerSince }) => {
  return (
    <TableRow>
      <TableCell>{name}</TableCell>
      <TableCell>{customerSince}</TableCell>
      <TableCell>
        <Button
          variant="outline"
          size="sm"
          onClick={() => toast.add({ title: "Test" })}
        >
          Bearbeiten
        </Button>
      </TableCell>
    </TableRow>
  );
};
