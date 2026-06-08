"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "../../../services/adminApi";
import { useState } from "react";

export default function AdminUsers() {
  const queryClient = useQueryClient();
  const [success, setSuccess] = useState("");

  const { data: users, isLoading } = useQuery({
    queryKey: ["adminUsers"],
    queryFn: adminApi.getUsers,
  });

  const toggleRoleMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: "USER" | "ADMIN" }) =>
      adminApi.updateUserRole(id, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminUsers"] });
      setSuccess("Rol de usuario actualizado");
      setTimeout(() => setSuccess(""), 3000);
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: adminApi.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminUsers"] });
      setSuccess("Usuario eliminado");
      setTimeout(() => setSuccess(""), 3000);
    },
  });

  if (isLoading) {
    return <div className="text-center py-20 text-[#475569]">Cargando usuarios...</div>;
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Gestión de Usuarios</h1>
        <p className="text-[#94a3b8] mt-1">Administra los roles y cuentas de los usuarios.</p>
      </div>

      {success && <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-2xl">{success}</div>}

      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/3 text-xs uppercase text-[#94a3b8] tracking-wider">
              <th className="p-4 font-semibold">Nombre</th>
              <th className="p-4 font-semibold">Correo</th>
              <th className="p-4 font-semibold">Puntos</th>
              <th className="p-4 font-semibold">Rol</th>
              <th className="p-4 font-semibold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users?.map((u: any) => (
              <tr key={u.id} className="hover:bg-white/3 transition-colors text-sm">
                <td className="p-4 font-bold">{u.name}</td>
                <td className="p-4 text-[#94a3b8]">{u.email}</td>
                <td className="p-4 font-mono font-bold text-[#f5a623]">{u.totalPoints} pts</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    u.role === "ADMIN"
                      ? "bg-purple-500/10 border border-purple-500/20 text-purple-400"
                      : "bg-blue-500/10 border border-blue-500/20 text-blue-400"
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-4 text-right flex items-center justify-end gap-2">
                  <button
                    onClick={() => toggleRoleMutation.mutate({ id: u.id, role: u.role === "ADMIN" ? "USER" : "ADMIN" })}
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs transition-all"
                  >
                    Cambiar Rol
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`¿Estás seguro de eliminar a ${u.name}?`)) {
                        deleteUserMutation.mutate(u.id);
                      }
                    }}
                    className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all text-xs"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
