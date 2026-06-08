"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../store/authStore";
import api from "../../services/api";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RoomsPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const qc = useQueryClient();

  useEffect(() => {
    if (!user) router.push("/auth");
  }, [user, router]);

  const [newRoomName, setNewRoomName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [msg, setMsg] = useState("");

  const { data: rooms } = useQuery({
    queryKey: ["rooms"],
    queryFn: () => api.get("/rooms").then((r) => r.data),
    enabled: !!user,
  });

  const createRoom = useMutation({
    mutationFn: (name: string) =>
      api.post("/rooms", { ownerId: user!.id, name }).then((r) => r.data),
    onSuccess: () => {
      setNewRoomName("");
      setMsg("✅ Sala creada exitosamente");
      qc.invalidateQueries({ queryKey: ["rooms"] });
    },
    onError: (e: any) => setMsg("❌ " + (e?.response?.data?.message ?? "Error")),
  });

  const joinRoom = useMutation({
    mutationFn: (code: string) =>
      api.post("/rooms/join", { userId: user!.id, invitationCode: code }).then((r) => r.data),
    onSuccess: () => {
      setJoinCode("");
      setMsg("✅ Te uniste a la sala");
      qc.invalidateQueries({ queryKey: ["rooms"] });
    },
    onError: (e: any) => setMsg("❌ " + (e?.response?.data?.message ?? "Error")),
  });

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]" />
      </div>

      <header className="relative z-10 border-b border-white/5 bg-[#0a0f1e]/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => router.push("/dashboard")} className="text-[#94a3b8] hover:text-white transition-colors">
              ← Volver
            </button>
            <h1 className="text-lg font-bold">Mis Salas</h1>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-8 space-y-8">
        {msg && (
          <div className={`rounded-xl px-4 py-3 text-sm ${msg.startsWith("✅") ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
            {msg}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {/* Create Room */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-bold mb-4">Crear Sala</h2>
            <div className="space-y-3">
              <input
                type="text"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                placeholder="Nombre de la sala"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-[#f5a623]/50"
              />
              <button
                onClick={() => { setMsg(""); createRoom.mutate(newRoomName); }}
                disabled={!newRoomName || createRoom.isPending}
                className="w-full py-3 bg-[#f5a623] text-[#0a0f1e] font-bold rounded-xl hover:bg-[#f5a623]/90 transition-all disabled:opacity-40"
              >
                {createRoom.isPending ? "Creando..." : "Crear Sala"}
              </button>
            </div>
          </div>

          {/* Join Room */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-bold mb-4">Unirse a Sala</h2>
            <div className="space-y-3">
              <input
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="Código de invitación (ej. A1B2)"
                maxLength={8}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#475569] focus:outline-none focus:border-[#f5a623]/50 tracking-widest"
              />
              <button
                onClick={() => { setMsg(""); joinRoom.mutate(joinCode); }}
                disabled={!joinCode || joinRoom.isPending}
                className="w-full py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/15 transition-all disabled:opacity-40 border border-white/10"
              >
                {joinRoom.isPending ? "Uniéndose..." : "Unirse"}
              </button>
            </div>
          </div>
        </div>

        {/* Room List */}
        <section>
          <h2 className="text-xl font-bold mb-4">Todas las Salas</h2>
          {(!rooms || rooms.length === 0) ? (
            <div className="text-center text-[#475569] py-12 bg-white/3 border border-white/5 rounded-2xl">
              <p className="text-4xl mb-3">🏟️</p>
              <p>No hay salas disponibles aún.</p>
              <p className="text-sm mt-1">¡Crea la primera!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {rooms.map((room: any) => (
                <div key={room.id} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-lg">{room.name}</h3>
                      <p className="text-[#94a3b8] text-sm">
                        Creada por {room.owner?.name}
                      </p>
                      <p className="text-[#475569] text-sm mt-1">
                        {room.members?.length ?? 0} miembro(s)
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block bg-[#f5a623]/10 border border-[#f5a623]/20 text-[#f5a623] text-xs font-mono px-3 py-1 rounded-lg">
                        {room.invitationCode}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
