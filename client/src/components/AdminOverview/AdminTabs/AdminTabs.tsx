import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ClientControlContainer from "../ClientControl/ClientControlContainer";
import CoworkerControlContainer from "../CoworkerControl/CoworkerControlContainer";

const TABS_TRIGGER_CLASSNAME = "cursor-pointer text-lg";

const AdminTabs = () => {
  return (
    <div className="w-full">
      <Tabs orientation="vertical" defaultValue={"client-control"}>
        <TabsList>
          <TabsTrigger className={TABS_TRIGGER_CLASSNAME} value={"home"}>
            Home
          </TabsTrigger>
          <TabsTrigger className={TABS_TRIGGER_CLASSNAME} value="calendar">
            Kalender
          </TabsTrigger>
          <TabsTrigger className={TABS_TRIGGER_CLASSNAME} value="inventory">
            Inventar
          </TabsTrigger>
          <TabsTrigger
            className={TABS_TRIGGER_CLASSNAME}
            value="client-control"
          >
            Kunden
          </TabsTrigger>
          <TabsTrigger
            className={TABS_TRIGGER_CLASSNAME}
            value="coworker-control"
          >
            Mitarbeiter
          </TabsTrigger>
        </TabsList>
        <TabsContent className={"w-full"} value="client-control">
          <ClientControlContainer />
        </TabsContent>
        <TabsContent className={"w-full"} value="coworker-control">
          <CoworkerControlContainer />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminTabs;
