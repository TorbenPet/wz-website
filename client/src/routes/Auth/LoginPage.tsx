import { useState, type FormEvent } from "react";
import { LogIn } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/authContext";
import { accountHomePath, routes } from "@/lib/routes";
import AuthShell from "./AuthShell";

const fieldClassName =
  "mt-1.5 h-11 w-full border border-[#ccd7cd] bg-white px-3 text-sm text-[#20372f] outline-none transition focus:border-[#3d755b] focus:ring-2 focus:ring-[#3d755b]/15";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const user = await login(email, password);
      navigate(accountHomePath(user.accountType), {
        replace: true,
      });
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to sign in.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell eyebrow="Kundenkonto" title="Einloggen">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <label className="block text-sm font-medium text-[#344b40]">
          E-Mail Adresse
          <input
            className={fieldClassName}
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="block text-sm font-medium text-[#344b40]">
          Passwort
          <input
            className={fieldClassName}
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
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
          <LogIn size={16} />
          {isSubmitting ? "Einloggen..." : "Einloggen"}
        </button>
        <p className="text-center text-xs text-[#082567]">
          Konten werden durch eine Einladung eines Mitarbeiters erstellt.
        </p>
        <Link className="sr-only" to={routes.login} aria-label="Zurück zum Einloggen">
          Einloggen
        </Link>
      </form>
    </AuthShell>
  );
};

export default LoginPage;
