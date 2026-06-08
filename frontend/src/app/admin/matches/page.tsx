"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "../../../services/adminApi";
import { useState } from "react";

export default function AdminMatches() {
  const queryClient = useQueryClient();
  const [homeTeamId, setHomeTeamId] = useState("");
  const [awayTeamId, setAwayTeamId] = useState("");
  const [matchDate, setMatchDate] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [scores, setScores] = useState<Record<string, { home: number; away: number }>>({});

  const { data: matches, isLoading: loadingMatches } = useQuery({
    queryKey: ["adminMatches"],
    queryFn: adminApi.getMatches,
  });

  const { data: teams, isLoading: loadingTeams } = useQuery({
    queryKey: ["adminTeams"],
    queryFn: adminApi.getTeams,
  });

  const createMatchMutation = useMutation({
    mutationFn: (data: { homeTeamId: string; awayTeamId: string; matchDate: string }) =>
      import("../../../services/api").then((m) => m.default.post("/matches", data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminMatches"] });
      setHomeTeamId("");
      setAwayTeamId("");
      setMatchDate("");
      setSuccess("Partido creado exitosamente");
      setTimeout(() => setSuccess(""), 3000);
    },
    onError: (err: any) => {
      setError(err?.response?.data?.message ?? "Error al crear partido");
      setTimeout(() => setError(""), 3000);
    },
  });

  const updateResultMutation = useMutation({
    mutationFn: ({ id, homeGoals, awayGoals }: { id: string; homeGoals: number; awayGoals: number }) =>
      adminApi.updateMatchResult(id, { homeGoals, awayGoals }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminMatches"] });
      setSuccess("Resultado guardado");
      setTimeout(() => setSuccess(""), 3000);
    },
  });

  const evaluateMutation = useMutation({
    mutationFn: (id: string) => adminApi.evaluateMatch(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminMatches"] });
      setSuccess("Predicciones evaluadas y puntos otorgados");
      setTimeout(() => setSuccess(""), 3000);
    },
    onError: (err: any) => {
      setError(err?.response?.data?.message ?? "Error al evaluar predicciones");
      setTimeout(() => setError(""), 3000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!homeTeamId || !awayTeamId || !matchDate) {
      setError("Todos los campos son obligatorios");
      return;
    }
    if (homeTeamId === awayTeamId) {
      setError("Los equipos no pueden ser iguales");
      return;
    }
    createMatchMutation.mutate({ homeTeamId, awayTeamId, matchDate: new Date(matchDate).toISOString() });
  };

  if (loadingMatches || loadingTeams) {
    return <div className="text-center py-20 text-[#475569]">Cargando partidos...</div>;
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Gestión de Partidos</h1>
        <p className="text-[#94a3b8] mt-1">Crea partidos y sube los resultados finales.</p>
      </div>

      {success && <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-2xl">{success}</div>}
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Match */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Crear Nuevo Partido</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-[#94a3b8] mb-1">Equipo Local</label>
              <select
                value={homeTeamId}
                onChange={(e) => setHomeTeamId(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#f5a623]/50"
              >
                <option value="">Seleccionar Local</option>
                {teams?.map((t: any) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#94a3b8] mb-1">Equipo Visitante</label>
              <select
                value={awayTeamId}
                onChange={(e) => setAwayTeamId(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#f5a623]/50"
              >
                <option value="">Seleccionar Visitante</option>
                {teams?.map((t: any) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#94a3b8] mb-1">Fecha y Hora</label>
              <input
                type="datetime-local"
                value={matchDate}
                onChange={(e) => setMatchDate(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#f5a623]/50"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-[#f5a623] text-[#0a0f1e] font-bold rounded-xl hover:bg-[#f5a623]/90 transition-all"
            >
              Crear Partido
            </button>
          </form>
        </div>

        {/* Match List */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-xl font-bold mb-4">Partidos Registrados</h2>
          <div className="space-y-4">
            {matches?.map((m: any) => {
              const isFinished = m.status === "FINISHED";
              const score = scores[m.id] || { home: m.homeGoals ?? 0, away: m.awayGoals ?? 0 };

              return (
                <div key={m.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-lg">
                      {m.homeTeam?.name} <span className="text-[#94a3b8] text-sm">vs</span> {m.awayTeam?.name}
                    </p>
                    <p className="text-xs text-[#94a3b8] mt-1">
                      {new Date(m.matchDate).toLocaleString("es-PE")} | {m.status}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      disabled={isFinished}
                      value={score.home}
                      onChange={(e) => setScores({ ...scores, [m.id]: { ...score, home: Number(e.target.value) } })}
                      className="w-12 bg-white/5 border border-white/10 rounded-lg py-1 text-center font-bold font-mono focus:outline-none"
                    />
                    <span className="text-white/40 font-mono">–</span>
                    <input
                      type="number"
                      disabled={isFinished}
                      value={score.away}
                      onChange={(e) => setScores({ ...scores, [m.id]: { ...score, away: Number(e.target.value) } })}
                      className="w-12 bg-white/5 border border-white/10 rounded-lg py-1 text-center font-bold font-mono focus:outline-none"
                    />

                    {!isFinished ? (
                      <button
                        onClick={() => updateResultMutation.mutate({ id: m.id, homeGoals: score.home, awayGoals: score.away })}
                        className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-bold transition-all"
                      >
                        Guardar
                      </button>
                    ) : (
                      <button
                        onClick={() => evaluateMutation.mutate(m.id)}
                        className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-bold transition-all"
                      >
                        Evaluar
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            {matches?.length === 0 && (
              <p className="text-center text-[#475569] py-8 text-sm">No hay partidos registrados.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
