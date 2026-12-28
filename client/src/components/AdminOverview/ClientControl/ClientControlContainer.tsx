import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AddressCard from "@/components/ui/Address/AddressCard";
import NoteList from "@/components/ui/Note/NoteList";
import ClientSearchPopover from "./ClientSearchPopover";
import { useMemo, useState } from "react";
import { Client, ClientDocumentType } from "@/lib/types/user";
import ClientCreator from "./ClientCreator";
import MissionOverview from "@/components/Mission/MissionOverview";
import { Separator } from "@/components/ui/separator";
import ClientDocumentTable from "@/components/Client/ClientDocument/ClientDocumentTable";

const ClientControlContainer = () => {
  const [client, setClient] = useState<Client | undefined>(undefined);

  const sitePlans = useMemo(() => {
    if (!client) return [];
    return client.documents.filter(
      (d) => d.documentType === ClientDocumentType.SITE_PLAN,
    );
  }, [client]);

  const securityDetails = useMemo(() => {
    if (!client) return [];
    return client.documents.filter(
      (d) => d.documentType === ClientDocumentType.SECURITY_DETAILS,
    );
  }, [client]);

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-16">
              <span>Kundenübersicht</span>
              <ClientSearchPopover client={client} setClient={setClient} />
              <ClientCreator />
            </div>
          </CardTitle>
        </CardHeader>
        <Separator />
        <CardContent>
          {client ? (
            <div className="grid grid-cols-3 gap-x-8 gap-y-8">
              <div className="flex flex-col gap-8 col-span-2">
                <MissionOverview
                  clientId={client.id}
                  missions={client.missions}
                  admin
                />
              </div>
              <div className="flex flex-col gap-8">
                <AddressCard address={client?.address} />
                <NoteList clientId={client.id} notes={client.notes} />
              </div>

              <div className="col-span-3 flex gap-8">
                <ClientDocumentTable
                  canCreate
                  clientId={client.id}
                  documentType={ClientDocumentType.SITE_PLAN}
                  headerTitle="Lagepläne"
                  caption="Alle gespeicherten Lagepläne für den Kunden"
                  documents={sitePlans}
                  admin
                />
                <ClientDocumentTable
                  canCreate
                  clientId={client.id}
                  documentType={ClientDocumentType.SECURITY_DETAILS}
                  headerTitle="Sicherheitsdatenblätter"
                  caption="Sicherheitsdatenblätter des Kunden"
                  documents={securityDetails}
                  admin
                />
              </div>
            </div>
          ) : (
            <span>Bitte wählen Sie einen Kunden</span>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientControlContainer;
