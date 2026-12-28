import { Coworker } from "@/lib/types/user";
import { ChevronDown, ChevronUp, Phone } from "lucide-react";
import { FC, useMemo, useState } from "react";
import { Button } from "../button";
import QualificationItem from "./QualificationItem";

interface CoworkerItemProps {
  coworker: Coworker;
}

const CoworkerItem: FC<CoworkerItemProps> = ({ coworker }) => {
  const [open, setOpen] = useState<boolean>(false);

  const chevron = useMemo(() => {
    if (open) return <ChevronUp />;
    return <ChevronDown />;
  }, [open]);

  return (
    <div className="px-8 py-4 border-t border-b flex flex-col">
      <div className="flex justify-between items-center">
        <div className={"flex flex-col gap-1"}>
          <span className="text-lg font-semibold">{coworker.address.name}</span>
          <div className="flex gap-2 items-center">
            <Phone size={14} />
            <span>{coworker.address.phoneNumber}</span>
          </div>
        </div>
        <Button variant={"ghost"} onClick={() => setOpen((prev) => !prev)}>
          {chevron}
        </Button>
      </div>
      {open && (
        <div className="flex flex-col gap-1 mt-4">
          <span className="text-lg">Qualifikationen</span>
          <div>
            {coworker.qualifications.map((q) => (
              <QualificationItem qualification={q} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CoworkerItem;
