import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Qualifications from "./Qualifications";
const TABS_TRIGGER_CLASSNAME = "cursor-pointer text-2xl py-4 px-6";

const ClientTabs = () => {
  return (
    <Tabs className="h-full">
      <TabsList className="mb-8">
        <TabsTrigger className={TABS_TRIGGER_CLASSNAME} value="qualifications">
          Qualifikationen
        </TabsTrigger>
        <TabsTrigger className={TABS_TRIGGER_CLASSNAME} value="inspections">
          Besuchsberichte
        </TabsTrigger>
        <TabsTrigger className={TABS_TRIGGER_CLASSNAME} value="maps">
          Lagepläne
        </TabsTrigger>
        <TabsTrigger
          className={TABS_TRIGGER_CLASSNAME}
          value="safety-data-sheets"
        >
          Sicherheitsdatenblätter
        </TabsTrigger>
      </TabsList>
      <TabsContent value="qualifications">
        <Qualifications />
      </TabsContent>
      <TabsContent value="inspections">
        <div>Besuchsberichte</div>
      </TabsContent>
      <TabsContent value="maps">
        <div>Lagepläne</div>
      </TabsContent>
      <TabsContent value="safety-data-sheets">
        <div>Sicherheitsdatenblätter</div>
      </TabsContent>
    </Tabs>
  );
};

export default ClientTabs;
