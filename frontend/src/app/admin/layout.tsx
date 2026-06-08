"use client";

import { useAuthStore } from "../../store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!user) {
      router.push("/auth");
    } else if (user.role !== "ADMIN") {
      router.push("/dashboard");
    }
  }, [user, router]);

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center text-white">
        <p className="text-lg text-[#94a3b8]">Verificando permisos de administrador...</p>
      </div>
    );
  }

  const links = [
    { href: "/admin/dashboard", label: "📊 Dashboard" },
    { href: "/admin/matches", label: "⚽ Partidos" },
    { href: "/admin/teams", label: "🚩 Equipos" },
    { href: "/admin/rooms", label: "🏟️ Salas" },
    { href: "/admin/users", label: "👥 Usuarios" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white/5 border-b md:border-b-0 md:border-r border-white/10 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <span className="text-2xl">⚽</span>
            <span className="font-bold text-lg bg-gradient-to-r from-[#f5a623] to-amber-500 bg-clip-text text-transparent">
              MundialPro Admin
            </span>
          </div>
          <nav className="space-y-2">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? "bg-[#f5a623] text-[#0a0f1e] shadow-lg shadow-[#f5a623]/25"
                      : "text-[#94a3b8] hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-8 md:mt-0 border-t border-white/10 pt-4 flex flex-col gap-2">
          <Link
            href="/dashboard"
            className="block text-center text-xs text-[#94a3b8] hover:text-white py-2 bg-white/5 rounded-lg transition-colors"
          >
            Volver al App
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
