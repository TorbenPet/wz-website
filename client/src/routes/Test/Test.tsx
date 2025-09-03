import { Button } from "@/components/ui/button";

const Test = () => {
  const handleTest = async () => {
    try {
      const response = await fetch("/api/test/contract/cleanUp");
      const data = await response.json();
      console.log("data: ", data);
    } catch (err) {
      console.log("error: ", err);
    }
  };

  return (
    <div className="flex justify-center py-16">
      <Button onClick={handleTest}>Test</Button>
    </div>
  );
};

export default Test;
