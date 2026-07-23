import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="px-6 py-4 border-b border-black/[.08] dark:border-white/[.145]">
        <h1 className="font-semibold text-lg mb-2">Admin Panel</h1>
        <nav className="flex gap-4 text-sm">
          <Link href="/admin/users" className="hover:underline">
            Users
          </Link>
          <Link href="/admin/videos" className="hover:underline">
            Videos
          </Link>
        </nav>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
