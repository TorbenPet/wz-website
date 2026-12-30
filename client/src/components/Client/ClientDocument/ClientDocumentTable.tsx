import DocumentDownloader from "@/components/DocumentViewer/DocumentDownloader";
import { portalUrl, routes } from "@/lib/routes";
import { Button } from "@/components/ui/button";
import ClientDocumentUploader from "@/components/ui/Client/ClientDocumentUploader";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ClientPortalDocument, ClientDocumentType } from "@/lib/types/user";
import { Eye, Plus, Trash2 } from "lucide-react";
import { FC, useCallback, useState } from "react";

interface Props {
  headerTitle?: string;
  caption?: string;
  clientId?: number;
  documents: ClientPortalDocument[];
  canCreate?: boolean;
  documentType: ClientDocumentType;
  admin?: boolean;
}

const ClientDocumentTable: FC<Props> = ({
  headerTitle,
  caption,
  clientId,
  documents,
  canCreate,
  documentType,
  admin,
}) => {
  const [fileUploaderOpen, setFileUploaderOpen] = useState<boolean>(false);

  return (
    <div className="w-full min-w-0">
      {headerTitle && (
        <span className="text-lg font-semibold">{headerTitle}</span>
      )}
      <Table>
        {caption && <TableCaption>{caption}</TableCaption>}
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>
              {canCreate && (
                <div className="flex justify-end">
                  <Button
                    variant={"success"}
                    onClick={() => setFileUploaderOpen(true)}
                  >
                    <Plus />
                    Neu
                  </Button>
                  <ClientDocumentUploader
                    clientId={clientId}
                    title={`${headerTitle} hochladen`}
                    documentType={documentType}
                    open={fileUploaderOpen}
                    setOpen={setFileUploaderOpen}
                  />
                </div>
              )}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((cd) => (
            <ClientDocumentRow key={cd.id} document={cd} admin={admin} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ClientDocumentTable;

interface RowProps {
  document: ClientPortalDocument;
  admin?: boolean;
}

const ClientDocumentRow: FC<RowProps> = ({ document, admin }) => {
  const openViewer = useCallback(() => {
    const url = portalUrl(`${routes.document}?id=${encodeURIComponent(document.fileId)}`);
    window.open(url, "_blank");
  }, [document]);

  return (
    <TableRow>
      <TableCell>{document.file.fileName}</TableCell>
      <TableCell>
        <div className="flex justify-end gap-1 items-center">
          <Button variant={"outline"} onClick={openViewer}>
            <Eye />
          </Button>
          <DocumentDownloader fileId={document.fileId} />
          {admin && (
            <Button variant={"destructive"}>
              <Trash2 />
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
};
