import { MissionDisplay } from "@/lib/types/mission.types";
import { useAuth } from "@/hooks/authContext";
import { FC, useState } from "react";
import LabeledText from "../ui/Labeled/LabeledText";
import { formatDate, translateMissionStatus } from "@/lib/utils";
import CoworkerItem from "../ui/Coworker/CoworkerItem";
import ServiceReportTable from "../ServiceReports/ServiceReportTable";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import ServiceReportUploader from "../ServiceReports/ServiceReportUploader";

interface Props {
  mission: MissionDisplay;
}

const MissionView: FC<Props> = ({ mission }) => {
  const [creatorOpen, setCreatorOpen] = useState<boolean>(false);
  const { user } = useAuth();
  const isCoworker = user?.accountType === "coworker";
  const labeledTextClassName = "";
  return (
    <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
      <div className="flex flex-col col-span-1 gap-2">
        <LabeledText
          label="Auftragsdatum"
          text={formatDate(mission.missionDate)}
          className={labeledTextClassName}
        />

        <LabeledText
          label="Status"
          text={translateMissionStatus(mission.status)}
          className={labeledTextClassName}
        />

        <LabeledText
          label="Schädlingstyp"
          text={mission.pestType?.name ?? "—"}
          className={labeledTextClassName}
        />
      </div>

      {isCoworker && (
        <div className="col-span-1">
          <span className="text-xl font-semibold">Mitarbeiter</span>
          {mission.coworkers?.map((c) => (
            <CoworkerItem key={c.id} coworker={c} />
          ))}
        </div>
      )}

      <div className="min-w-0 sm:col-span-2">
        <div className="flex justify-between">
          <span className="text-xl font-semibold">Serviceberichte</span>
          {isCoworker && (
            <>
              <Button variant={"success"} onClick={() => setCreatorOpen(true)}>
                <Plus /> Neu
              </Button>
              <ServiceReportUploader
                missionId={mission.id}
                clientId={mission.clientId}
                open={creatorOpen}
                setOpen={setCreatorOpen}
              />
            </>
          )}
        </div>
        <ServiceReportTable reports={mission.serviceReports} />
      </div>
    </div>
  );
};

export default MissionView;
