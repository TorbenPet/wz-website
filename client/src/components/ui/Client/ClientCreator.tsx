import { useState } from "react";
import EasyDialog from "../EasyDialog/EasyDialog";

const ClientCreator = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <EasyDialog open={open} setOpen={setOpen} title="Kunden erstellen">
      <div className="flex flex-col gap-1"></div>
    </EasyDialog>
  );
};

export default ClientCreator;
