import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EasyDialog from "@/components/ui/EasyDialog/EasyDialog";
import { Separator } from "@/components/ui/separator";
import CoworkerInvitationForm from "@/routes/Auth/CoworkerInvitationForm";
import CoworkerTable from "./CoworkerTable";

const CoworkerControlContainer = () => {
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-6">
          <CardTitle>Mitarbeiterübersicht</CardTitle>
          <Button variant="success" onClick={() => setOpen(true)}>
            <Plus />
            Neuer Mitarbeiter
          </Button>
        </div>
      </CardHeader>
      <Separator />
      <CardContent>
        <CoworkerTable />
      </CardContent>
      <EasyDialog
        open={open}
        setOpen={setOpen}
        title="Mitarbeiter erstellen"
        description="Der Mitarbeiter erhält einen einmaligen Link zur Einrichtung seines Accounts."
        className="max-h-[90vh] overflow-y-auto sm:max-w-lg"
      >
        {open && <CoworkerInvitationForm onDone={() => setOpen(false)} />}
      </EasyDialog>
    </Card>
  );
};

export default CoworkerControlContainer;
