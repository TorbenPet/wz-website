import DocumentViewer from "@/components/DocumentViewer/DocumentViewer";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

const DocumentViewerRoute = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const parsedId = useMemo(() => {
    return id ? parseInt(id) : undefined;
  }, [id]);

  return (
    <div className="px-32 py-8">
      {parsedId && <DocumentViewer fileId={parsedId} />}
    </div>
  );
};

export default DocumentViewerRoute;
