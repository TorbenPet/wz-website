import { CoworkerQualification } from "@/lib/types/user";
import { portalUrl, routes } from "@/lib/routes";
import { FC, useCallback } from "react";
import { Button } from "../button";
import { Download, Eye } from "lucide-react";

interface QualificationItemProps {
  qualification: CoworkerQualification;
}

const QualificationItem: FC<QualificationItemProps> = ({ qualification }) => {
  const openViewer = useCallback(() => {
    const url = portalUrl(`${routes.document}?id=${encodeURIComponent(qualification.fileId)}`);
    window.open(url, "_blank");
  }, [qualification]);

  return (
    <div className="flex justify-between items-center">
      <span>{qualification.qualification.title}</span>
      <div className="flex gap-1">
        <Button variant={"outline"} onClick={openViewer}>
          <Eye />
        </Button>
        <Button variant={"outline"}>
          <Download />
        </Button>
      </div>
    </div>
  );
};

export default QualificationItem;
