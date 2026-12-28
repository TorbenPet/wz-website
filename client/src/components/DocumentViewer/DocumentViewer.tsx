import { FC, useMemo } from "react";
import { apiUrl } from "@/lib/routes";
import { Card } from "../ui/card";

interface Props {
  fileId: number;
  height?: number;
  width?: number;
}

const DocumentViewer: FC<Props> = ({ fileId, width, height }) => {
  const url = useMemo(() => {
    return apiUrl(`/file/serve?id=${encodeURIComponent(fileId)}`);
  }, [fileId]);

  return (
    <Card className="h-[100vh] px-8 py-4">
      <iframe
        src={url}
        width={width}
        height={height}
        className="h-full w-full"
      />
    </Card>
  );
};

export default DocumentViewer;
