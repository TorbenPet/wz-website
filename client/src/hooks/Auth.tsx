import { useCallback, useEffect, useState } from "react";
import { apiUrl } from "@/lib/routes";
import {
  AuthContext,
  type AuthUser,
  type ClientInvitation,
  type CoworkerInvitation,
} from "./authContext";

async function readResponse(response: Response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = Array.isArray(body.message)
      ? body.message.join(" ")
      : body.message;
    throw new Error(message ?? "The request could not be completed.");
  }
  return body;
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const response = await fetch(apiUrl("/auth/me"), {
        credentials: "include",
      });
      const body = await readResponse(response);
      setUser(body.user);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const response = await fetch(apiUrl("/auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    const body = await readResponse(response);
    const user: AuthUser | undefined = body.user;
    if (!user || (user.accountType !== "client" && user.accountType !== "coworker")) {
      throw new Error("The login response did not contain a valid account type.");
    }
    setUser(user);
    return user;
  };

  const acceptInvitation = async (token: string, password: string) => {
    const response = await fetch(apiUrl("/auth/accept-invitation"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ token, password }),
    });
    const body = await readResponse(response);
    setUser(body.user);
  };

  const inviteCoworker = async (profile: CoworkerInvitation) => {
    const response = await fetch(apiUrl("/auth/coworker-invitations"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(profile),
    });
    await readResponse(response);
  };

  const inviteClient = async (profile: ClientInvitation) => {
    const response = await fetch(apiUrl("/auth/client-invitations"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(profile),
    });
    await readResponse(response);
  };

  const logout = useCallback(async () => {
    try {
      await fetch(apiUrl("/auth/logout"), {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        refreshUser,
        login,
        acceptInvitation,
        inviteCoworker,
        inviteClient,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
