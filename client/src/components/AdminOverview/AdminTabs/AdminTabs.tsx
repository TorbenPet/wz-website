import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ClientControlContainer from "../ClientControl/ClientControlContainer";
import CoworkerControlContainer from "../CoworkerControl/CoworkerControlContainer";
import { useMediaQuery } from "@uidotdev/usehooks";

const TABS_TRIGGER_CLASSNAME = "min-h-9 cursor-pointer text-lg";

const AdminTabs = () => {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="w-full min-w-0">
      <Tabs
        className="min-w-0"
        orientation={isDesktop ? "vertical" : "horizontal"}
        defaultValue={"client-control"}
      >
        <TabsList className="!h-auto w-full flex-wrap justify-start gap-1 md:!h-fit md:w-fit md:flex-nowrap md:self-start">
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
        <TabsContent className="w-full min-w-0" value="client-control">
          <ClientControlContainer />
        </TabsContent>
        <TabsContent className="w-full min-w-0" value="coworker-control">
          <CoworkerControlContainer />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminTabs;
