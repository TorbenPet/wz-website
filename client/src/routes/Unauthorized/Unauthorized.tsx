import { ArrowRight, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/authContext";
import { accountHomePath, routes } from "@/lib/routes";
import AuthShell from "../Auth/AuthShell";

const UnauthorizedPage = () => {
  const { user, isLoading } = useAuth();

  return (
    <AuthShell eyebrow="Zugriff" title="Zugriff nicht möglich">
      <div className="space-y-6">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e6f4f9] text-[#082567]">
          <ShieldAlert aria-hidden="true" size={24} />
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-[#53645c]">
          <p>Für diese Seite haben Sie keine Berechtigung.</p>
          <p>
            Wenn Sie Zugriff benötigen, wenden Sie sich bitte an unser Team.
          </p>
        </div>
        {!isLoading && (
          <div className="flex flex-col gap-4">
            <Link
              className="flex min-h-11 items-center justify-center gap-2 bg-[#00aeef] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#204c39] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#082567]"
              to={user ? accountHomePath(user.accountType) : routes.login}
            >
              {user
                ? user.accountType === "client"
                  ? "Zum Kundenportal"
                  : "Zum Mitarbeiterbereich"
                : "Zur Anmeldung"}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            {user && (
              <Link
                className="text-center text-sm font-medium text-[#082567] underline underline-offset-4"
                to={routes.logout}
              >
                Mit einem anderen Konto anmelden
              </Link>
            )}
          </div>
        )}
      </div>
    </AuthShell>
  );
};

export default UnauthorizedPage;
