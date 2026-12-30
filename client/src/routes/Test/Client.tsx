import { Spinner } from "@/components/ui/spinner";
import ClientLanding from "@/components/Views/Client/ClientLanding";
import { useClientById } from "@/hooks/User/useClientById";
import { useAuth } from "@/hooks/authContext";

const Client = () => {
  const { user } = useAuth();
  const clientId = user?.accountType === "client" ? user.profileId : undefined;
  const validClientId =
    typeof clientId === "number" && Number.isInteger(clientId) && clientId > 0;
  const { data: client, isError } = useClientById(
    validClientId ? clientId : undefined,
  );

  return (
    <div className="flex min-w-0 flex-1 flex-col px-4 py-4 sm:px-8 sm:py-8 lg:px-16">
      {!validClientId || isError ? (
        <p role="alert">Das Kundenprofil konnte nicht geladen werden.</p>
      ) : client ? (
        <ClientLanding client={client} />
      ) : (
        <div className="flex justify-center items-center">
          <Spinner className="size-8" />
        </div>
      )}
    </div>
  );
};

export default Client;
