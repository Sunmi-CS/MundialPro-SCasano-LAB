"use client";

import { useQuery } from "@tanstack/react-query";
import { adminApi } from "../../../services/adminApi";

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["adminStats"],
    queryFn: adminApi.getStats,
  });

  if (isLoading) {
    return <div className="text-center py-20 text-[#475569]">Cargando estadísticas...</div>;
  }

  const statCards = [
    { label: "Usuarios Registrados", value: stats?.totalUsers ?? 0, icon: "👥", color: "from-blue-500/20 to-indigo-500/5" },
    { label: "Partidos", value: stats?.totalMatches ?? 0, icon: "⚽", color: "from-emerald-500/20 to-teal-500/5" },
    { label: "Predicciones", value: stats?.totalPredictions ?? 0, icon: "🔮", color: "from-purple-500/20 to-pink-500/5" },
    { label: "Salas Creadas", value: stats?.totalRooms ?? 0, icon: "🏟️", color: "from-amber-500/20 to-orange-500/5" },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Dashboard de Administración</h1>
        <p className="text-[#94a3b8] mt-1">Resumen del estado general del proyecto.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className={`relative overflow-hidden bg-gradient-to-br ${card.color} border border-white/10 rounded-3xl p-6 transition-all hover:scale-[1.02] duration-300`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-[#94a3b8] uppercase tracking-wider">{card.label}</p>
                <h3 className="text-4xl font-black text-white mt-2">{card.value}</h3>
              </div>
              <span className="text-3xl p-3 bg-white/5 rounded-2xl">{card.icon}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <h2 className="text-xl font-bold mb-4">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
            <div>
              <h4 className="font-semibold">Gestionar Partidos</h4>
              <p className="text-xs text-[#94a3b8] mt-1">Sube resultados de partidos reales y evalúa predicciones de usuarios.</p>
            </div>
            <a
              href="/admin/matches"
              className="mt-4 inline-block text-center py-2 bg-[#f5a623] hover:bg-[#f5a623]/90 text-[#0a0f1e] font-bold text-xs rounded-lg transition-colors"
            >
              Ir a Partidos
            </a>
          </div>
          <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
            <div>
              <h4 className="font-semibold">Gestionar Equipos</h4>
              <p className="text-xs text-[#94a3b8] mt-1">Agrega y actualiza la lista de países, banderas y grupos de la copa.</p>
            </div>
            <a
              href="/admin/teams"
              className="mt-4 inline-block text-center py-2 bg-[#f5a623] hover:bg-[#f5a623]/90 text-[#0a0f1e] font-bold text-xs rounded-lg transition-colors"
            >
              Ir a Equipos
            </a>
          </div>
          <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
            <div>
              <h4 className="font-semibold">Lista de Usuarios</h4>
              <p className="text-xs text-[#94a3b8] mt-1">Controla roles, visualiza puntajes de usuarios y elimina cuentas inactivas.</p>
            </div>
            <a
              href="/admin/users"
              className="mt-4 inline-block text-center py-2 bg-[#f5a623] hover:bg-[#f5a623]/90 text-[#0a0f1e] font-bold text-xs rounded-lg transition-colors"
            >
              Ir a Usuarios
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
