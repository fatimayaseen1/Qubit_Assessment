"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { fetchSession, logout as logoutRequest, updateSession, type AuthResult, type User } from "@/lib/auth";

type AuthContextValue = {
  /** `null` while loading or when signed out. */
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  updateUser: (patch: { name?: string; email?: string }) => Promise<AuthResult>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchSession().then((result) => {
      if (cancelled) return;
      if (result.ok) setUser(result.user);
      else router.replace("/login");
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [router]);

  const updateUser = useCallback(async (patch: { name?: string; email?: string }) => {
    const result = await updateSession(patch);
    if (result.ok) setUser(result.user);
    return result;
  }, []);

  const logout = useCallback(async () => {
    await logoutRequest();
    setUser(null);
    // Full reload: Next keeps visited pages' client state alive (cacheComponents),
    // so a hard navigation guarantees no signed-in state survives logout.
    window.location.replace("/login");
  }, []);

  const value = useMemo(
    () => ({ user, loading, isAdmin: user?.role === "admin", updateUser, logout }),
    [user, loading, updateUser, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
