'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthModal } from '@/context/AuthModalContext';

const navItems = [
  { label: 'Users', href: '/admin/users', icon: 'group' },
  { label: 'Videos', href: '/admin/videos', icon: 'movie' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuthModal();

  const activeLabel = navItems.find((item) => pathname?.startsWith(item.href))?.label ?? 'Admin';

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen flex bg-background text-on-surface font-body-md">
      {/* Sidebar */}
      <aside
        className={`${collapsed ? 'w-16' : 'w-56'} shrink-0 bg-surface-container border-r border-outline-variant/30 flex flex-col transition-all duration-200`}
      >
        <div className="h-16 flex items-center px-3 border-b border-outline-variant/30">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-lg hover:bg-surface-elevated"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          {!collapsed && (
            <span className="ml-2 font-title-lg text-title-lg text-primary tracking-tight">
              Admin
            </span>
          )}
        </div>
        <nav className="flex-1 py-4 flex flex-col gap-1 px-2">
          {navItems.map((item) => {
            const isActive = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-label-md text-label-md ${
                  isActive
                    ? 'bg-surface-elevated text-primary'
                    : 'text-on-surface-variant hover:bg-surface-elevated hover:text-primary'
                }`}
                title={item.label}
              >
                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 shrink-0 flex items-center justify-between px-6 bg-surface/70 backdrop-blur-xl border-b border-outline-variant/30 sticky top-0 z-40">
          <h1 className="font-title-lg text-title-lg text-on-surface">{activeLabel}</h1>
          <div className="relative">
            <button
              onClick={() => setProfileOpen((o) => !o)}
              className="w-9 h-9 rounded-full overflow-hidden border-2 border-transparent hover:border-primary transition-colors"
            >
              <img
                alt="Admin profile avatar"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKoA_mEReZpijFxfJG_ilcGaFD4i0ZKKLNN31DOpEKTqXAA0ehmrkbHAH9030UxBEJLst9mFIskF3AKiScaSbP1rSIXoNkukjW1Li-FYLJ_SJqLSXwGXTXssDfpFzxHwdE-HmvZ83Bffxs4nuG2NZY1V6w-HZdgbw47jrxdaOE4KOViqWpe2POaEJazsI1BTs0WIBVOHf_4q7XYXcZAZwDj2rvSd99cTXKNTccL2qfTF8H1j-r7yZWeA-Xn0wtvu0BFM_Uy0Ntrhs"
              />
            </button>
            {profileOpen && (
              <div className="absolute top-full right-0 mt-2 w-40 bg-surface-container border border-outline-variant/30 rounded-lg shadow-lg py-2 z-50">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-on-surface-variant hover:bg-surface-elevated hover:text-primary transition-colors font-label-sm text-label-sm cursor-pointer"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 p-6 overflow-x-auto">{children}</main>
      </div>
    </div>
  );
}
