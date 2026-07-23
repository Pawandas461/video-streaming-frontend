"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type AuthModalMode = "login" | "signup";

interface AuthModalContextValue {
  isOpen: boolean;
  mode: AuthModalMode;
  isLoggedIn: boolean;
  openModal: (mode: AuthModalMode) => void;
  closeModal: () => void;
  login: () => void;
  logout: () => void;
}

const AuthModalContext = createContext<AuthModalContextValue | undefined>(undefined);

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AuthModalMode>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(Boolean(localStorage.getItem("accessToken")));
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      mode,
      isLoggedIn,
      openModal: (nextMode: AuthModalMode) => {
        setMode(nextMode);
        setIsOpen(true);
      },
      closeModal: () => setIsOpen(false),
      login: () => setIsLoggedIn(true),
      logout: () => {
        localStorage.removeItem("accessToken");
        document.cookie = "token=; path=/; max-age=0";
        setIsLoggedIn(false);
      },
    }),
    [isOpen, mode, isLoggedIn],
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
