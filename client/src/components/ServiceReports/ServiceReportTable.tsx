import { FC } from "react";
import { portalUrl, routes } from "@/lib/routes";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { ServiceReportDisplay } from "@/lib/types/mission.types";
import { formatDate } from "@/lib/utils";
import { Button } from "../ui/button";
import { Eye } from "lucide-react";
import DocumentDownloader from "../DocumentViewer/DocumentDownloader";

interface TableProps {
  reports: ServiceReportDisplay[];
}

const ServiceReportTable: FC<TableProps> = ({ reports }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Datum</TableHead>
          <TableHead>Titel</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {reports.map((r) => (
          <ServiceReportRow report={r} />
        ))}
      </TableBody>
    </Table>
  );
};

export default ServiceReportTable;

interface RowProps {
  report: ServiceReportDisplay;
}

const ServiceReportRow: FC<RowProps> = ({ report }) => {
  const url = portalUrl(`${routes.document}?id=${encodeURIComponent(report.fileId)}`);

  return (
    <TableRow>
      <TableCell>{formatDate(report.createdAt)}</TableCell>
      <TableCell>Abschlussbericht</TableCell>
      <TableCell>
        <div className="flex flex-row-reverse gap-1">
          <DocumentDownloader fileId={report.fileId} />
          <Button
            variant={"outline"}
            onClick={() => window.open(url, "_blank")}
          >
            <Eye />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
};
