import { FC } from "react";
import EasyDialog from "../ui/EasyDialog/EasyDialog";
import { MissionDisplay } from "@/lib/types/mission.types";
import MissionView from "./MissionView";

interface Props {
  mission: MissionDisplay;
  setMission?: (mission: MissionDisplay) => void;
  open: boolean;
  setOpen: (bool: boolean) => void;
}

const MissionDialog: FC<Props> = ({ mission, open, setOpen }) => {
  return (
    <EasyDialog
      open={open}
      setOpen={setOpen}
      title={mission.title}
      description={mission.description}
      className="px-8 py-4"
    >
      <MissionView mission={mission} />
    </EasyDialog>
  );
};

export default MissionDialog;
