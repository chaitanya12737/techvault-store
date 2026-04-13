import type { UserProfile } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import React, { createContext, useMemo } from "react";

export interface AuthContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
  principal: string | null;
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;
  login: () => void;
  logout: () => void;
  mockLogin: (name: string, email: string) => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [mockUser, setMockUser] = React.useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem("techvault_mock_user");
      return stored ? (JSON.parse(stored) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  const iiAuthenticated = loginStatus === "success" || !!identity;
  const isAuthenticated = iiAuthenticated || !!mockUser;
  const isLoading = loginStatus === "initializing";
  const principal =
    identity?.getPrincipal().toText() ?? mockUser?.principal ?? null;

  const activeProfile = profile ?? mockUser;

  const mockLogin = React.useCallback((name: string, email: string) => {
    const user: UserProfile = {
      principal: `mock-${email}`,
      displayName: name,
      email,
      shippingAddresses: [],
      createdAt: Date.now(),
    };
    localStorage.setItem("techvault_mock_user", JSON.stringify(user));
    setMockUser(user);
  }, []);

  const logout = React.useCallback(() => {
    localStorage.removeItem("techvault_mock_user");
    setMockUser(null);
    setProfile(null);
    clear();
  }, [clear]);

  const value = useMemo(
    () => ({
      isAuthenticated,
      isLoading,
      principal,
      profile: activeProfile,
      setProfile,
      login,
      logout,
      mockLogin,
    }),
    [
      isAuthenticated,
      isLoading,
      principal,
      activeProfile,
      login,
      logout,
      mockLogin,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
