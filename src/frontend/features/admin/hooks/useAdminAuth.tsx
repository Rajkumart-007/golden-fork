"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ADMIN_DEMO_CREDENTIALS } from "@frontend/data/admin";

interface AdminAuthContextValue {
  isHydrated: boolean;
  isAuthenticated: boolean;
  adminEmail: string | null;
  login: (email: string, password: string, rememberMe: boolean) => boolean;
  logout: () => void;
}

const AUTH_LOCAL_KEY = "golden-fork-admin-auth-local";
const AUTH_SESSION_KEY = "golden-fork-admin-auth-session";

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const persisted =
          window.localStorage.getItem(AUTH_LOCAL_KEY) ??
          window.sessionStorage.getItem(AUTH_SESSION_KEY);
        if (persisted) {
          const parsed = JSON.parse(persisted) as { email?: string };
          if (parsed.email) {
            setIsAuthenticated(true);
            setAdminEmail(parsed.email);
          }
        }
      } catch {
        // Ignore storage errors
      } finally {
        setIsHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const login = useCallback(
    (email: string, password: string, rememberMe: boolean): boolean => {
      const normalizedEmail = email.trim().toLowerCase();
      const isValid =
        normalizedEmail === ADMIN_DEMO_CREDENTIALS.email &&
        password === ADMIN_DEMO_CREDENTIALS.password;

      if (!isValid) return false;

      setIsAuthenticated(true);
      setAdminEmail(normalizedEmail);

      try {
        const payload = JSON.stringify({ email: normalizedEmail });
        if (rememberMe) {
          window.localStorage.setItem(AUTH_LOCAL_KEY, payload);
          window.sessionStorage.removeItem(AUTH_SESSION_KEY);
        } else {
          window.sessionStorage.setItem(AUTH_SESSION_KEY, payload);
          window.localStorage.removeItem(AUTH_LOCAL_KEY);
        }
      } catch {
        // Ignore storage errors
      }

      return true;
    },
    []
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setAdminEmail(null);
    try {
      window.localStorage.removeItem(AUTH_LOCAL_KEY);
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      isHydrated,
      isAuthenticated,
      adminEmail,
      login,
      logout,
    }),
    [isHydrated, isAuthenticated, adminEmail, login, logout]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }
  return ctx;
}
