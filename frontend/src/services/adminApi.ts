import api from './api';

export const adminApi = {
  getStats: () => api.get('/admin/stats').then((r) => r.data),
  getUsers: () => api.get('/admin/users').then((r) => r.data),
  updateUserRole: (id: string, role: 'USER' | 'ADMIN') => api.patch(`/admin/users/${id}/role`, { role }).then((r) => r.data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`).then((r) => r.data),
  getMatches: () => api.get('/admin/matches').then((r) => r.data),
  getRooms: () => api.get('/admin/rooms').then((r) => r.data),
  deleteRoom: (id: string) => api.delete(`/admin/rooms/${id}`).then((r) => r.data),
  getTeams: () => api.get('/admin/teams').then((r) => r.data),
  createTeam: (team: { name: string; flag: string; group: string }) => api.post('/admin/teams', team).then((r) => r.data),
  updateTeam: (id: string, team: any) => api.patch(`/admin/teams/${id}`, team).then((r) => r.data),
  deleteTeam: (id: string) => api.delete(`/admin/teams/${id}`).then((r) => r.data),
  updateMatchResult: (id: string, result: { homeGoals: number; awayGoals: number }) => api.patch(`/matches/${id}/result`, result).then((r) => r.data),
  evaluateMatch: (id: string) => api.post(`/predictions/evaluate/${id}`).then((r) => r.data),
};
