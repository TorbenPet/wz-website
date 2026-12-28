import { ClientDocumentType } from "@/lib/types/user";
import { FC, useState } from "react";
import FileDnD from "./FileDnD";
import EasyDialog from "../EasyDialog/EasyDialog";
import { Button } from "../button";

interface Props {
  title: string;
  open: boolean;
  setOpen: (bool: boolean) => void;
  documentType: ClientDocumentType;
}

const FileUploader: FC<Props> = ({ title, open, setOpen }) => {
  const [files, setFiles] = useState<File[]>();

  return (
    <EasyDialog title={title} open={open} setOpen={setOpen}>
      <FileDnD files={files} onFilesChange={setFiles} />
      <Button>Erstellen</Button>
    </EasyDialog>
  );
};

export default FileUploader;
