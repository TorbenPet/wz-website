import { Button } from "@/components/ui/button";
import { Image } from "rsuite";

const LogoutScreen = () => {
  const LOGIN_SERVER_URL = import.meta.env.VITE_LOGIN_SERVER_URL;
  const REDIRECT_URL = import.meta.env.VITE_AUTH_REDIRECT_URL;
  const COMPANY_LOGIN_URL = `${LOGIN_SERVER_URL}/login?from=${encodeURI(REDIRECT_URL)}`;

  const handleRedirectToLogin = () => {
    window.location.href = COMPANY_LOGIN_URL;
  };

  return (
    <div className="flex flex-col w-full h-screen justify-center items-center gap-8">
      <Image src={"ContractManager.png"} width={150} height={150} />
      <p className="text-xl font-bold">Vertragsmanagement</p>
      <p className="text-lg">
        Sie wurden ausgeloggt. Wir wünschen noch einen schönen Tag.
      </p>
      <Button onClick={handleRedirectToLogin}>Login</Button>
    </div>
  );
};

export default LogoutScreen;
