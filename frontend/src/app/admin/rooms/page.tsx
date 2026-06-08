"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "../../../services/adminApi";
import { useState } from "react";

export default function AdminRooms() {
  const queryClient = useQueryClient();
  const [success, setSuccess] = useState("");

  const { data: rooms, isLoading } = useQuery({
    queryKey: ["adminRooms"],
    queryFn: adminApi.getRooms,
  });

  const deleteRoomMutation = useMutation({
    mutationFn: adminApi.deleteRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminRooms"] });
      setSuccess("Sala eliminada exitosamente");
      setTimeout(() => setSuccess(""), 3000);
    },
  });

  if (isLoading) {
    return <div className="text-center py-20 text-[#475569]">Cargando salas...</div>;
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Gestión de Salas</h1>
        <p className="text-[#94a3b8] mt-1">Supervisa y elimina salas creadas por usuarios.</p>
      </div>

      {success && <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-2xl">{success}</div>}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <h2 className="text-xl font-bold mb-4">Salas Activas</h2>
        <div className="space-y-4">
          {rooms?.map((room: any) => (
            <div key={room.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">{room.name}</h3>
                <p className="text-xs text-[#94a3b8] mt-1">
                  Creado por: {room.owner?.name} | Código: <span className="font-mono bg-white/10 px-2 py-0.5 rounded">{room.invitationCode}</span>
                </p>
                <p className="text-xs text-[#94a3b8] mt-1">
                  Miembros: {room._count?.members ?? 0}
                </p>
              </div>
              <button
                onClick={() => {
                  if (confirm(`¿Eliminar la sala "${room.name}"?`)) {
                    deleteRoomMutation.mutate(room.id);
                  }
                }}
                className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all text-sm"
              >
                🗑️ Eliminar
              </button>
            </div>
          ))}
          {rooms?.length === 0 && (
            <p className="text-center text-[#475569] py-8 text-sm">No hay salas creadas.</p>
          )}
        </div>
      </div>
    </div>
  );
}
