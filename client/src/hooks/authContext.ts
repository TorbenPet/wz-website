import { createContext, useContext } from "react";

export type AuthUser = {
  loginDataId: number;
  accountType: "coworker" | "client";
  profileId: number;
  email: string;
  displayName: string;
};

export type CoworkerInvitation = {
  email: string;
  name: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  phoneNumber: string;
};

export type ClientInvitation = {
  email: string;
  name: string;
  name2: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  phoneNumber: string;
};

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  refreshUser: () => Promise<void>;
  login: (email: string, password: string) => Promise<AuthUser>;
  acceptInvitation: (token: string, password: string) => Promise<void>;
  inviteCoworker: (profile: CoworkerInvitation) => Promise<void>;
  inviteClient: (profile: ClientInvitation) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
