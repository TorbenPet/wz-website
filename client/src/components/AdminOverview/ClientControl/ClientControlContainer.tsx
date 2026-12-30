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
            <div className="flex flex-wrap items-center gap-3 sm:gap-6">
              <span>Kundenübersicht</span>
              <ClientSearchPopover client={client} setClient={setClient} />
              <ClientCreator />
            </div>
          </CardTitle>
        </CardHeader>
        <Separator />
        <CardContent>
          {client ? (
            <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="flex min-w-0 flex-col gap-8 lg:col-span-2">
                <MissionOverview
                  clientId={client.id}
                  missions={client.missions}
                  admin
                />
              </div>
              <div className="flex min-w-0 flex-col gap-8">
                <AddressCard address={client?.address} />
                <NoteList clientId={client.id} notes={client.notes} />
              </div>

              <div className="flex min-w-0 flex-col gap-8 lg:col-span-3 lg:flex-row">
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
