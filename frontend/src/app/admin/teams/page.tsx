"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "../../../services/adminApi";
import { useState } from "react";

export default function AdminTeams() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [flag, setFlag] = useState("");
  const [group, setGroup] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { data: teams, isLoading } = useQuery({
    queryKey: ["adminTeams"],
    queryFn: adminApi.getTeams,
  });

  const createTeamMutation = useMutation({
    mutationFn: adminApi.createTeam,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminTeams"] });
      setName("");
      setFlag("");
      setGroup("");
      setSuccess("Equipo creado exitosamente");
      setTimeout(() => setSuccess(""), 3000);
    },
    onError: (err: any) => {
      setError(err?.response?.data?.message ?? "Error al crear equipo");
      setTimeout(() => setError(""), 3000);
    },
  });

  const deleteTeamMutation = useMutation({
    mutationFn: adminApi.deleteTeam,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminTeams"] });
      setSuccess("Equipo eliminado exitosamente");
      setTimeout(() => setSuccess(""), 3000);
    },
    onError: (err: any) => {
      setError(err?.response?.data?.message ?? "Error al eliminar equipo");
      setTimeout(() => setError(""), 3000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !flag || !group) {
      setError("Todos los campos son obligatorios");
      return;
    }
    createTeamMutation.mutate({ name, flag, group });
  };

  if (isLoading) {
    return <div className="text-center py-20 text-[#475569]">Cargando equipos...</div>;
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Gestión de Equipos</h1>
        <p className="text-[#94a3b8] mt-1">Crea y edita los países que participan.</p>
      </div>

      {success && <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-2xl">{success}</div>}
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Team */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Crear Nuevo Equipo</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-[#94a3b8] mb-1">Nombre</label>
              <input
                type="text"
                placeholder="Argentina"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-[#f5a623]/50"
              />
            </div>
            <div>
              <label className="block text-sm text-[#94a3b8] mb-1">Bandera (Emoji o URL)</label>
              <input
                type="text"
                placeholder="🇦🇷"
                value={flag}
                onChange={(e) => setFlag(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-[#f5a623]/50"
              />
            </div>
            <div>
              <label className="block text-sm text-[#94a3b8] mb-1">Grupo</label>
              <input
                type="text"
                placeholder="Grupo A"
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-[#f5a623]/50"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-[#f5a623] text-[#0a0f1e] font-bold rounded-xl hover:bg-[#f5a623]/90 transition-all"
            >
              Crear Equipo
            </button>
          </form>
        </div>

        {/* Teams list */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-xl font-bold mb-4 font-sans">Equipos Registrados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {teams?.map((t: any) => (
              <div key={t.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{t.flag}</span>
                  <div>
                    <h3 className="font-bold">{t.name}</h3>
                    <p className="text-xs text-[#94a3b8]">{t.group}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (confirm(`¿Estás seguro de eliminar a ${t.name}?`)) {
                      deleteTeamMutation.mutate(t.id);
                    }
                  }}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all text-sm"
                >
                  🗑️
                </button>
              </div>
            ))}
            {teams?.length === 0 && (
              <p className="text-center text-[#475569] py-8 text-sm col-span-2">No hay equipos registrados.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
