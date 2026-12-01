"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { logout as clearSession, readSessionCookie, setSession, subscribeSession } from "@/lib/auth";
import { decodeSession, type Session } from "@/lib/session";

type AuthContextValue = {
  /** `null` before hydration or when signed out. */
  user: Session | null;
  isAdmin: boolean;
  updateUser: (patch: Partial<Omit<Session, "id" | "role">>) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const raw = useSyncExternalStore(subscribeSession, readSessionCookie, () => null);
  const user = useMemo(() => decodeSession(raw), [raw]);

  const updateUser = useCallback<AuthContextValue["updateUser"]>(
    (patch) => {
      if (user) setSession({ ...user, ...patch });
    },
    [user],
  );

  const logout = useCallback(() => {
    clearSession();
    router.replace("/login");
  }, [router]);

  const value = useMemo(
    () => ({ user, isAdmin: user?.role === "admin", updateUser, logout }),
    [user, updateUser, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
