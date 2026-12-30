import { MissionDisplay, MissionStatus } from "@/lib/types/mission.types";
import MissionTable from "./MissionTable";
import { FC, useMemo, useState } from "react";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import MissionCreator from "./MissionCreator";

interface Props {
  missions: MissionDisplay[];
  clientId: number;
  admin?: boolean;
}

const MissionOverview: FC<Props> = ({ missions, clientId, admin }) => {
  const [creatorOpen, setCreatorOpen] = useState<boolean>(false);

  const completedMissions = useMemo(() => {
    return missions.filter((m) => m.status === MissionStatus.COMPLETED);
  }, [missions]);

  const outstandingMissions = useMemo(() => {
    return missions.filter((m) => m.status !== MissionStatus.COMPLETED);
  }, [missions]);

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-xl font-bold">Aufträge</span>
        {admin && (
          <>
            <Button variant={"success"} onClick={() => setCreatorOpen(true)}>
              <Plus /> Neu
            </Button>
            <MissionCreator
              clientId={clientId}
              open={creatorOpen}
              setOpen={setCreatorOpen}
            />
          </>
        )}
      </div>
      <div className="flex h-full min-w-0 flex-col gap-8 xl:flex-row">
        <MissionTable
          headerTitle="Ausstehend"
          caption={"Übersicht über geplante Aufträge"}
          missions={outstandingMissions}
        />
        <MissionTable
          headerTitle={"Abgeschlossen"}
          caption={"Übersicht über die letzten Aufträge"}
          missions={completedMissions}
        />
      </div>
    </div>
  );
};

export default MissionOverview;
