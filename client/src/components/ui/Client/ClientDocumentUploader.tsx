import { ClientDocumentType } from "@/lib/types/user";
import { apiUrl } from "@/lib/routes";
import { FC, useCallback, useState } from "react";
import EasyDialog from "../EasyDialog/EasyDialog";
import { Button } from "../button";
import LabeledInput from "../Labeled/LabeledInput";
import FileDnD from "../File/FileDnD";
import { toast } from "../toast";
import { Plus } from "lucide-react";
import { Spinner } from "../spinner";

interface Props {
  title: string;
  open: boolean;
  setOpen: (bool: boolean) => void;
  clientId?: number;
  documentType?: ClientDocumentType;
}

const ClientDocumentUploader: FC<Props> = ({
  clientId,
  documentType,
  title,
  open,
  setOpen,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>("");
  const [files, setFiles] = useState<File[]>([]);

  const validate = useCallback(() => {
    if (files.length === 0) {
      toast.add({ title: "Bitte eine Datei anhängen." });
      return false;
    }
    if (fileName.trim() === "") {
      toast.add({ title: "Bitte einen Dateinamen wählen." });
      return false;
    }
    if (!fileName.trim().toLowerCase().endsWith(".pdf")) {
      toast.add({ title: "Der Dateiname muss mit .pdf enden." });
      return false;
    }
    if (!documentType) {
      toast.add({ title: "Bitte einen Dokumententypen wählen." });
      return false;
    }
    if (!clientId) {
      toast.add({ title: "Bitte einen Kunden wählen." });
      return false;
    }
    return true;
  }, [clientId, documentType, fileName, files]);

  const handleSubmit = useCallback(async () => {
    setLoading(true);
    if (!validate()) {
      setLoading(false);
      return;
    }
    try {
      const formData = new FormData();
      formData.append("file", files[0]);
      formData.append("fileName", fileName);
      formData.append("clientId", String(clientId));
      formData.append("documentType", documentType as string);

      const res = await fetch(apiUrl("/clientDocument"), {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        toast.add({
          title: "Es ist ein Fehler bei der Verarbeitung aufgetreten.",
        });
        console.log("Res: ", res);
        return;
      }
    } catch (err) {
      toast.add({
        title: "Es ist ein Fehler bei der Übertragung aufgetreten.",
      });
      console.log("Err: ", err);
    } finally {
      setLoading(false);
    }
  }, [documentType, clientId, title, files]);

  return (
    <EasyDialog title={title} open={open} setOpen={setOpen}>
      <LabeledInput
        label={"Dateiname"}
        value={fileName}
        onChange={(e) => setFileName(e.target.value)}
      />
      <FileDnD files={files} onFilesChange={setFiles} />
      <Button variant={"success"} disabled={loading} onClick={handleSubmit}>
        {loading ? (
          <>
            <Spinner />
            Warten...
          </>
        ) : (
          <>
            <Plus />
            Erstellen
          </>
        )}
      </Button>
    </EasyDialog>
  );
};

export default ClientDocumentUploader;
