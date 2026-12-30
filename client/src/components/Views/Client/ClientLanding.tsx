import ClientDocumentTable from "@/components/Client/ClientDocument/ClientDocumentTable";
import MissionOverview from "@/components/Mission/MissionOverview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClientPortal, ClientDocumentType } from "@/lib/types/user";
import { FC, useMemo } from "react";

interface Props {
  client: ClientPortal;
}

const ClientLanding: FC<Props> = ({ client }) => {
  const sitePlans = useMemo(() => {
    return client.documents.filter(
      (d) => d.documentType === ClientDocumentType.SITE_PLAN,
    );
  }, [client]);

  const securityDetails = useMemo(() => {
    return client.documents.filter(
      (d) => d.documentType === ClientDocumentType.SECURITY_DETAILS,
    );
  }, [client]);

  return (
    <Card className="min-w-0 flex-1 sm:px-4 lg:px-8">
      <CardHeader>
        <CardTitle className="text-2xl">
          Willkommen in Ihrem Kundenportal
        </CardTitle>
      </CardHeader>
      <CardContent className="flex min-w-0 flex-1 flex-col">
        <Tabs className="min-w-0">
          <TabsList className="!h-auto w-full flex-wrap justify-start gap-1 sm:flex-nowrap">
            <TabsTrigger className="min-h-9" value={"missions"}>Aufträge</TabsTrigger>
            <TabsTrigger className="min-h-9" value={"securityDetails"}>
              Sicherheitsdatenblätter
            </TabsTrigger>
            <TabsTrigger className="min-h-9" value={"sitePlan"}>Lagepläne</TabsTrigger>
          </TabsList>
          <TabsContent value={"missions"}>
            <MissionOverview clientId={client.id} missions={client.missions} />
          </TabsContent>
          <TabsContent value={"securityDetails"}>
            <ClientDocumentTable
              documentType={ClientDocumentType.SECURITY_DETAILS}
              headerTitle="Sicherheitsdatenblätter"
              caption="Ihre Sicherheitsdatenblätter"
              documents={securityDetails}
            />
          </TabsContent>
          <TabsContent value={"sitePlan"}>
            <ClientDocumentTable
              documentType={ClientDocumentType.SITE_PLAN}
              headerTitle="Lagepläne"
              caption="Ihre Lagepläne"
              documents={sitePlans}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ClientLanding;
