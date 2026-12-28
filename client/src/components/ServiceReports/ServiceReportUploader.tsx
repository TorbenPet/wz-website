import { FC, useCallback, useState } from "react";
import { apiUrl } from "@/lib/routes";
import EasyDialog from "../ui/EasyDialog/EasyDialog";
import LabeledInput from "../ui/Labeled/LabeledInput";
import FileDnD from "../ui/File/FileDnD";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { toast } from "../ui/toast";

interface Props {
  open: boolean;
  setOpen: (bool: boolean) => void;
  missionId: number;
  clientId: number;
}

const ServiceReportUploader: FC<Props> = ({
  open,
  setOpen,
  missionId,
  clientId,
}) => {
  const [fileName, setFileName] = useState<string>("");
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const validate = useCallback(() => {
    if (fileName.trim() === "") {
      toast.add({ title: "Bitte einen Titel angeben." });
      return false;
    }
    if (!fileName.trim().toLowerCase().endsWith(".pdf")) {
      toast.add({ title: "Der Dateiname muss mit .pdf enden." });
      return false;
    }
    if (files.length === 0) {
      toast.add({ title: "Bitte eine Datei hinterlegen." });
      return false;
    }
    return true;
  }, [fileName, files]);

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
      formData.append("missionId", String(missionId));
      formData.append("clientId", String(clientId));

      const res = await fetch(apiUrl("/serviceReports"), {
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
  }, [fileName, files, missionId]);

  return (
    <EasyDialog
      open={open}
      setOpen={setOpen}
      title="Servicebericht hochladen"
      description="Hier kann ein Servicebericht für den Auftrag hinterlegt werden."
    >
      <LabeledInput
        label="Dateiname"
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
            Hochladen
          </>
        )}
      </Button>
    </EasyDialog>
  );
};

export default ServiceReportUploader;
