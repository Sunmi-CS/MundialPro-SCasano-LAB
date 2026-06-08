"use client";

import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../store/authStore";
import api from "../../services/api";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PredictionsPage() {
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/auth");
  }, [user, router]);

  const { data: predictions, isLoading } = useQuery({
    queryKey: ["predictions", user?.id],
    queryFn: () => api.get(`/predictions/user/${user?.id}`).then((r) => r.data),
    enabled: !!user?.id,
  });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[150px]" />
      </div>

      <header className="relative z-10 border-b border-white/5 bg-[#0a0f1e]/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <button onClick={() => router.push("/dashboard")} className="text-[#94a3b8] hover:text-white transition-colors">
            ← Volver
          </button>
          <h1 className="text-lg font-bold">Mis Predicciones</h1>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="text-center py-20 text-[#475569]">Cargando predicciones...</div>
        ) : !predictions || predictions.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🔮</p>
            <p className="text-[#94a3b8] text-lg">Aún no tienes predicciones</p>
            <p className="text-[#475569] text-sm mt-2">Ve al dashboard para predecir partidos</p>
            <button
              onClick={() => router.push("/dashboard")}
              className="mt-6 px-6 py-3 bg-[#f5a623] text-[#0a0f1e] font-bold rounded-xl hover:bg-[#f5a623]/90 transition-all"
            >
              Ir al Dashboard
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {predictions.map((pred: any) => {
              const isFinished = pred.match?.status === "FINISHED";
              const isCorrectResult =
                isFinished &&
                pred.predictedHomeGoals === pred.match.homeGoals &&
                pred.predictedAwayGoals === pred.match.awayGoals;
              return (
                <div
                  key={pred.id}
                  className={`bg-white/5 border rounded-2xl p-5 flex items-center justify-between ${
                    isCorrectResult
                      ? "border-[#f5a623]/30 bg-[#f5a623]/5"
                      : "border-white/10"
                  }`}
                >
                  <div className="flex-1">
                    <p className="font-bold">
                      {pred.match?.homeTeam?.name ?? "Local"}{" "}
                      <span className="text-[#94a3b8]">vs</span>{" "}
                      {pred.match?.awayTeam?.name ?? "Visitante"}
                    </p>
                    <p className="text-[#94a3b8] text-sm mt-1">
                      Tu predicción:{" "}
                      <span className="text-white font-mono font-bold">
                        {pred.predictedHomeGoals} - {pred.predictedAwayGoals}
                      </span>
                    </p>
                    {isFinished && (
                      <p className="text-[#475569] text-xs mt-1">
                        Resultado real:{" "}
                        <span className="text-white font-mono">
                          {pred.match.homeGoals} - {pred.match.awayGoals}
                        </span>
                      </p>
                    )}
                  </div>
                  <div className="text-right ml-4">
                    {isFinished ? (
                      <div>
                        <span className="text-[#f5a623] text-2xl font-bold">
                          {pred.pointsAwarded ?? 0}
                        </span>
                        <span className="text-[#94a3b8] text-sm ml-1">pts</span>
                        {isCorrectResult && (
                          <p className="text-[#f5a623] text-xs mt-1">🎯 Exacto</p>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3 py-1 rounded-full">
                        Pendiente
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
