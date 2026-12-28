import { Download } from "lucide-react";
import { apiUrl } from "@/lib/routes";
import { Button } from "../ui/button";
import { FC, useCallback } from "react";
import { toast } from "../ui/toast";

interface Props {
  fileId: number;
}

const DocumentDownloader: FC<Props> = ({ fileId }) => {
  const handleDownload = useCallback(async () => {
    try {
      const res = await fetch(apiUrl(`/file/serve?id=${encodeURIComponent(fileId)}`));
      if (!res.ok) {
        throw new Error("Download failed");
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `file_${fileId}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      toast.add({ title: "Es ist ein Fehler beim Herunterladen aufgetreten." });
      console.error(error);
    }
  }, [fileId]);

  return (
    <Button variant="outline" onClick={handleDownload}>
      <Download />
    </Button>
  );
};

export default DocumentDownloader;
