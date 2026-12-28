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
import { useCoworkerList } from "@/hooks/User/useCoworkerList";

const CoworkerTable = () => {
  const { data: coworkers, isPending, isError, refetch } = useCoworkerList();

  if (isPending) {
    return <p role="status">Mitarbeiter werden geladen...</p>;
  }

  if (isError) {
    return (
      <div role="alert" className="flex flex-wrap items-center gap-3">
        <p>Die Mitarbeiter konnten nicht geladen werden.</p>
        <Button type="button" variant="outline" onClick={() => void refetch()}>
          Erneut versuchen
        </Button>
      </div>
    );
  }

  return (
    <Table>
      <TableCaption>Mitarbeiter</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>E-Mail</TableHead>
          <TableHead>Telefon</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {coworkers.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4}>Keine Mitarbeiter vorhanden.</TableCell>
          </TableRow>
        ) : (
          coworkers.map((coworker) => (
            <TableRow key={coworker.id}>
              <TableCell>{coworker.address?.name || "—"}</TableCell>
              <TableCell>{coworker.address?.email || "—"}</TableCell>
              <TableCell>{coworker.address?.phoneNumber || "—"}</TableCell>
              <TableCell>{coworker.isActive ? "Aktiv" : "Inaktiv"}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default CoworkerTable;
