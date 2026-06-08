"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../store/authStore";
import api from "../../services/api";

function StatCard({ label, value, icon }: { label: string; value: string | number; icon: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
      <div className="text-3xl">{icon}</div>
      <div>
        <p className="text-[#94a3b8] text-xs uppercase tracking-wider">{label}</p>
        <p className="text-white text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

function MatchCard({ match }: { match: any }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-3 flex-1">
        <span className="text-lg font-semibold">{match.homeTeam?.name ?? "Local"}</span>
      </div>
      <div className="text-center px-4">
        {match.status === "FINISHED" ? (
          <span className="text-[#f5a623] font-bold text-xl">
            {match.homeGoals} - {match.awayGoals}
          </span>
        ) : (
          <span className="text-[#94a3b8] text-sm">
            {new Date(match.matchDate).toLocaleDateString("es-PE", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        )}
      </div>
      <div className="flex items-center gap-3 flex-1 justify-end">
        <span className="text-lg font-semibold">{match.awayTeam?.name ?? "Visitante"}</span>
      </div>
    </div>
  );
}

function RankingRow({ user, rank }: { user: any; rank: number }) {
  const medals: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };
  return (
    <div className={`flex items-center gap-3 p-3 rounded-xl ${rank <= 3 ? "bg-[#f5a623]/5 border border-[#f5a623]/20" : "bg-white/3"}`}>
      <span className="w-8 text-center text-sm font-bold text-[#94a3b8]">
        {medals[rank] ?? rank}
      </span>
      <div className="flex-1">
        <p className="text-white font-medium text-sm">{user.name}</p>
        {user.streak?.currentStreak > 0 && (
          <p className="text-[#94a3b8] text-xs">🔥 Racha: {user.streak.currentStreak}</p>
        )}
      </div>
      <span className="text-[#f5a623] font-bold">{user.totalPoints} pts</span>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  useEffect(() => {
    if (!user) router.push("/auth");
  }, [user, router]);

  const { data: matches } = useQuery({
    queryKey: ["matches"],
    queryFn: () => api.get("/matches").then((r) => r.data),
    enabled: !!user,
  });

  const { data: ranking } = useQuery({
    queryKey: ["ranking"],
    queryFn: () => api.get("/stats/ranking").then((r) => r.data),
    enabled: !!user,
  });

  const { data: myStats } = useQuery({
    queryKey: ["myStats", user?.id],
    queryFn: () => api.get(`/stats/user/${user?.id}`).then((r) => r.data),
    enabled: !!user?.id,
  });

  const [predMatch, setPredMatch] = useState<string>("");
  const [homeG, setHomeG] = useState(0);
  const [awayG, setAwayG] = useState(0);
  const [predMsg, setPredMsg] = useState("");

  async function submitPrediction() {
    if (!predMatch || !user) return;
    try {
      await api.post("/predictions", {
        userId: user.id,
        matchId: predMatch,
        predictedHomeGoals: homeG,
        predictedAwayGoals: awayG,
      });
      setPredMsg("✅ Predicción guardada exitosamente");
    } catch (e: any) {
      setPredMsg("❌ " + (e?.response?.data?.message ?? "Error al guardar"));
    }
  }

  const upcomingMatches = matches?.filter((m: any) => m.status === "SCHEDULED").slice(0, 5) ?? [];
  const finishedMatches = matches?.filter((m: any) => m.status === "FINISHED").slice(0, 3) ?? [];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      {/* Background glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#f5a623]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 border-b border-white/5 bg-[#0a0f1e]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚽</span>
            <span className="font-bold text-lg">MundialPro</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#94a3b8] text-sm hidden sm:block">Hola, {user.name}</span>
            <button
              onClick={() => router.push("/rooms")}
              className="text-sm text-[#94a3b8] hover:text-white px-3 py-1 rounded-lg hover:bg-white/5 transition-colors"
            >
              🏟️ Salas
            </button>
            <button
              onClick={() => router.push("/predictions")}
              className="text-sm text-[#94a3b8] hover:text-white px-3 py-1 rounded-lg hover:bg-white/5 transition-colors"
            >
              🔮 Mis Predicciones
            </button>
            <button
              onClick={() => { logout(); router.push("/"); }}
              className="text-sm text-[#94a3b8] hover:text-white px-3 py-1 rounded-lg hover:bg-white/5 transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Mis Puntos" value={myStats?.totalPoints ?? 0} icon="🏆" />
          <StatCard label="Predicciones" value={myStats?.totalPredictions ?? 0} icon="📊" />
          <StatCard label="Promedio" value={`${myStats?.avgPointsPerMatch ?? 0} pts`} icon="📈" />
          <StatCard label="Racha" value={myStats?.streak?.currentStreak ?? 0} icon="🔥" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Matches & Prediction Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming */}
            <section>
              <h2 className="text-xl font-bold mb-4">Próximos Partidos</h2>
              {upcomingMatches.length === 0 ? (
                <p className="text-[#475569] text-sm">No hay partidos programados.</p>
              ) : (
                <div className="space-y-3">
                  {upcomingMatches.map((m: any) => <MatchCard key={m.id} match={m} />)}
                </div>
              )}
            </section>

            {/* Prediction Form */}
            {upcomingMatches.length > 0 && (
              <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-4">Hacer Predicción</h2>
                <div className="space-y-4">
                  <select
                    value={predMatch}
                    onChange={(e) => setPredMatch(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#f5a623]/50"
                  >
                    <option value="">Selecciona un partido</option>
                    {upcomingMatches.map((m: any) => (
                      <option key={m.id} value={m.id}>
                        {m.homeTeam?.name ?? "Local"} vs {m.awayTeam?.name ?? "Visitante"}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <label className="text-xs text-[#94a3b8] mb-1 block">Goles Local</label>
                      <input
                        type="number"
                        min={0}
                        max={20}
                        value={homeG}
                        onChange={(e) => setHomeG(Number(e.target.value))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-center text-xl focus:outline-none focus:border-[#f5a623]/50"
                      />
                    </div>
                    <span className="text-2xl text-[#475569] pt-5">–</span>
                    <div className="flex-1">
                      <label className="text-xs text-[#94a3b8] mb-1 block">Goles Visitante</label>
                      <input
                        type="number"
                        min={0}
                        max={20}
                        value={awayG}
                        onChange={(e) => setAwayG(Number(e.target.value))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-center text-xl focus:outline-none focus:border-[#f5a623]/50"
                      />
                    </div>
                  </div>
                  <button
                    onClick={submitPrediction}
                    disabled={!predMatch}
                    className="w-full py-3 bg-[#f5a623] text-[#0a0f1e] font-bold rounded-xl hover:bg-[#f5a623]/90 transition-all disabled:opacity-40"
                  >
                    Guardar Predicción
                  </button>
                  {predMsg && (
                    <p className={`text-sm text-center ${predMsg.startsWith("✅") ? "text-green-400" : "text-red-400"}`}>
                      {predMsg}
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Finished Matches */}
            {finishedMatches.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4">Resultados Recientes</h2>
                <div className="space-y-3">
                  {finishedMatches.map((m: any) => <MatchCard key={m.id} match={m} />)}
                </div>
              </section>
            )}
          </div>

          {/* Ranking */}
          <div>
            <h2 className="text-xl font-bold mb-4">Ranking Global</h2>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2">
              {(ranking ?? []).slice(0, 10).map((u: any, i: number) => (
                <RankingRow key={u.id} user={u} rank={i + 1} />
              ))}
              {(!ranking || ranking.length === 0) && (
                <p className="text-[#475569] text-sm text-center py-4">Aún no hay datos de ranking.</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
