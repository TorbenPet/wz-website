import { useState, type FormEvent } from "react";
import { KeyRound } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/authContext";
import { routes } from "@/lib/routes";
import AuthShell from "./AuthShell";

const fieldClassName =
  "mt-1.5 h-11 w-full border border-[#ccd7cd] bg-white px-3 text-sm text-[#20372f] outline-none transition focus:border-[#3d755b] focus:ring-2 focus:ring-[#3d755b]/15";

const AcceptInvitationPage = () => {
  const location = useLocation();
  const { acceptInvitation } = useAuth();
  const navigate = useNavigate();
  const token = new URLSearchParams(location.hash.slice(1)).get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Die Passwörter stimmen nicht überein.");
      return;
    }
    setIsSubmitting(true);
    try {
      await acceptInvitation(token, password);
      navigate("/", { replace: true });
    } catch (submitError) {
      if (
        submitError instanceof Error &&
        submitError.message === "Invitation is invalid or expired"
      ) {
        setError("Die Einladung ist ungültig oder abgelaufen.");
      } else {
        console.error("Einladung konnte nicht angenommen werden:", submitError);
        setError(
          "Das Konto konnte nicht eingerichtet werden. Bitte versuchen Sie es erneut.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell eyebrow="Einladung" title="Passwort festlegen">
      {token ? (
        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-[#344b40]">
            Neues Passwort
            <input
              className={fieldClassName}
              type="password"
              autoComplete="new-password"
              minLength={12}
              maxLength={128}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <span className="mt-1 block text-xs font-normal text-[#082567]">
              Verwenden Sie mindestens 12 Zeichen.
            </span>
          </label>
          <label className="block text-sm font-medium text-[#082567]">
            Passwort bestätigen
            <input
              className={fieldClassName}
              type="password"
              autoComplete="new-password"
              minLength={12}
              maxLength={128}
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
          </label>
          {error && (
            <p
              role="alert"
              className="border-l-2 border-[#b74a3c] pl-3 text-sm text-[#9b372b]"
            >
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex h-11 w-full items-center justify-center gap-2 bg-[#00aeef] px-4 text-sm font-semibold text-white transition hover:bg-[#204c39] disabled:cursor-wait disabled:opacity-60"
          >
            <KeyRound size={16} />
            {isSubmitting ? "Konto wird eingerichtet..." : "Passwort festlegen"}
          </button>
        </form>
      ) : (
        <div className="space-y-5 text-sm text-[#53645c]">
          <p>Der Einladungslink enthält keinen Token.</p>
          <Link
            className="font-semibold text-[#285b45] underline"
            to={routes.login}
          >
            Zur Anmeldung
          </Link>
        </div>
      )}
    </AuthShell>
  );
};

export default AcceptInvitationPage;
