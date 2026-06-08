import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const totalUsers = await this.prisma.user.count();
    const totalMatches = await this.prisma.match.count();
    const totalPredictions = await this.prisma.prediction.count();
    const totalRooms = await this.prisma.room.count();
    return { totalUsers, totalMatches, totalPredictions, totalRooms };
  }

  async getUsers() {
    return this.prisma.user.findMany({
      orderBy: { totalPoints: 'desc' },
    });
  }

  async updateUserRole(userId: string, role: 'USER' | 'ADMIN') {
    return this.prisma.user.update({
      where: { id: userId },
      data: { role },
    });
  }

  async deleteUser(userId: string) {
    return this.prisma.user.delete({
      where: { id: userId },
    });
  }

  async getMatches() {
    return this.prisma.match.findMany({
      include: { homeTeam: true, awayTeam: true },
      orderBy: { matchDate: 'asc' },
    });
  }

  async getRooms() {
    return this.prisma.room.findMany({
      include: { owner: true, _count: { select: { members: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deleteRoom(roomId: string) {
    return this.prisma.room.delete({
      where: { id: roomId },
    });
  }

  async getTeams() {
    return this.prisma.team.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async createTeam(data: { name: string; flag: string; group: string }) {
    return this.prisma.team.create({ data });
  }

  async updateTeam(id: string, data: { name?: string; flag?: string; group?: string }) {
    return this.prisma.team.update({
      where: { id },
      data,
    });
  }

  async deleteTeam(id: string) {
    return this.prisma.team.delete({
      where: { id },
    });
  }
}
