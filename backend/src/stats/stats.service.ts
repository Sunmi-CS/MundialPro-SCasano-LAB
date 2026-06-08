import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatsService {
  constructor(private prisma: PrismaService) {}

  async getGlobalRanking() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        avatar: true,
        totalPoints: true,
        streak: { select: { currentStreak: true } },
      },
      orderBy: { totalPoints: 'desc' },
      take: 50,
    });
  }

  async getRoomRanking(roomId: string) {
    const members = await this.prisma.roomMember.findMany({
      where: { roomId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
            totalPoints: true,
            streak: { select: { currentStreak: true } },
          },
        },
      },
      orderBy: { user: { totalPoints: 'desc' } },
    });
    return members.map((m) => m.user);
  }

  async getUserStats(userId: string) {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        totalPoints: true,
        streak: true,
        predictions: {
          select: { pointsAwarded: true },
        },
      },
    });

    const totalPredictions = user.predictions.length;
    const scoredPredictions = user.predictions.filter((p) => p.pointsAwarded != null);
    const avgPoints = scoredPredictions.length
      ? scoredPredictions.reduce((a, b) => a + (b.pointsAwarded ?? 0), 0) / scoredPredictions.length
      : 0;

    return {
      ...user,
      totalPredictions,
      avgPointsPerMatch: Math.round(avgPoints * 10) / 10,
    };
  }
}
