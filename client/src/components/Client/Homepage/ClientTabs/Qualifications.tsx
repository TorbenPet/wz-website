import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download } from "lucide-react";

const Qualifications = () => {
  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Qualifikation</TableHead>
            <TableHead>Erteilungsdatum</TableHead>
            <TableHead>Gültig bis</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>HPV-Zertifizierung</TableCell>
            <TableCell>20.06.2023</TableCell>
            <TableCell>20.06.2027</TableCell>
            <TableCell>
              <Button variant="ghost">
                <Download />
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default Qualifications;
