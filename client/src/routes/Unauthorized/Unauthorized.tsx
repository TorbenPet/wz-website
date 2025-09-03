import { ShieldAlert } from "lucide-react";

const UnauthorizedPage = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="flex flex-col items-center gap-2">
        <ShieldAlert color={"red"} size={100} />
        <p className="text-3xl">
          Du hast nicht die notwendige Berechtigung, um die Vertragsverwaltung
          aufzurufen.
        </p>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
