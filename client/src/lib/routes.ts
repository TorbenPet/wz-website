import type { AuthUser } from "@/hooks/authContext";

export const routes = {
  login: "/anmelden",
  logout: "/abmelden",
  client: "/kunde",
  coworker: "/mitarbeiter",
  inviteCoworker: "/mitarbeiter/einladen",
  document: "/dokument",
  acceptInvitation: "/einladung-annehmen",
  unauthorized: "/kein-zugriff",
} as const;

export const accountHomePath = (accountType: AuthUser["accountType"]) =>
  accountType === "client" ? routes.client : routes.coworker;

export const portalUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const apiUrl = (path: string) => portalUrl(`/api/${path.replace(/^\/+/, "")}`);
