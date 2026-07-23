"use client";

import { useAuthModal } from "@/context/AuthModalContext";

export default function Navbar() {
  const { openModal, isLoggedIn, logout } = useAuthModal();

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-black/[.08] dark:border-white/[.145]">
      <span className="font-semibold text-lg">StreamPortfolio</span>
      <div className="flex gap-3">
        {isLoggedIn ? (
          <button
            onClick={logout}
            className="text-sm px-4 py-2 rounded-full border border-solid border-black/[.08] dark:border-white/[.145] hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] transition-colors"
          >
            Logout
          </button>
        ) : (
          <>
            <button
              onClick={() => openModal("login")}
              className="text-sm px-4 py-2 rounded-full border border-solid border-black/[.08] dark:border-white/[.145] hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => openModal("signup")}
              className="text-sm px-4 py-2 rounded-full bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] transition-colors"
            >
              Sign up
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
