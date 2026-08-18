"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type AuthModalMode = "login" | "signup";

interface AuthUser {
  email: string;
  role: "user" | "admin";
}

interface AuthModalContextValue {
  isOpen: boolean;
  mode: AuthModalMode;
  isLoggedIn: boolean;
  user: AuthUser | null;
  isAdmin: boolean;
  openModal: (mode: AuthModalMode) => void;
  closeModal: () => void;
  login: () => void;
  logout: () => void;
}

const AuthModalContext = createContext<AuthModalContextValue | undefined>(undefined);

function decodeUser(token: string | null): AuthUser | null {
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    if (!payload?.email || !payload?.role) return null;
    return { email: payload.email, role: payload.role };
  } catch {
    return null;
  }
}

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AuthModalMode>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setIsLoggedIn(Boolean(token));
    setUser(decodeUser(token));
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      mode,
      isLoggedIn,
      user,
      isAdmin: user?.role === "admin",
      openModal: (nextMode: AuthModalMode) => {
        setMode(nextMode);
        setIsOpen(true);
      },
      closeModal: () => setIsOpen(false),
      login: () => {
        setIsLoggedIn(true);
        setUser(decodeUser(localStorage.getItem("accessToken")));
      },
      logout: () => {
        localStorage.removeItem("accessToken");
        document.cookie = "token=; path=/; max-age=0";
        setIsLoggedIn(false);
        setUser(null);
      },
    }),
    [isOpen, mode, isLoggedIn, user],
  );

  return <AuthModalContext.Provider value={value}>{children}</AuthModalContext.Provider>;
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (!context) {
    throw new Error("useAuthModal must be used within an AuthModalProvider");
  }
  return context;
}
