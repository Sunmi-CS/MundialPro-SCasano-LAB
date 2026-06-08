import { Injectable, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ScoringService } from '../scoring/scoring.service';

@Injectable()
export class PredictionsService {
  constructor(
    private prisma: PrismaService,
    private scoring: ScoringService,
  ) {}

  async create(userId: string, matchId: string, predictedHomeGoals: number, predictedAwayGoals: number) {
    const match = await this.prisma.match.findUniqueOrThrow({ where: { id: matchId } });
    if (match.status !== 'SCHEDULED') {
      throw new BadRequestException('Cannot predict on a match that has already started or finished');
    }
    const existing = await this.prisma.prediction.findUnique({
      where: { userId_matchId: { userId, matchId } },
    });
    if (existing) throw new ConflictException('You already predicted this match');

    return this.prisma.prediction.create({
      data: { userId, matchId, predictedHomeGoals, predictedAwayGoals },
    });
  }

  findByUser(userId: string) {
    return this.prisma.prediction.findMany({
      where: { userId },
      include: { match: { include: { homeTeam: true, awayTeam: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async evaluateMatch(matchId: string) {
    const match = await this.prisma.match.findUniqueOrThrow({
      where: { id: matchId },
      include: { predictions: { include: { user: { include: { streak: true } } } } },
    });

    if (match.status !== 'FINISHED' || match.homeGoals == null || match.awayGoals == null) {
      throw new BadRequestException('Match is not finished yet');
    }

    const results = [];
    for (const prediction of match.predictions) {
      const streak = prediction.user.streak?.currentStreak ?? 0;
      const result = this.scoring.evaluatePrediction(
        prediction.predictedHomeGoals,
        prediction.predictedAwayGoals,
        match.homeGoals,
        match.awayGoals,
        prediction.createdAt,
        match.matchDate,
        streak,
      );

      // Update prediction points
      await this.prisma.prediction.update({
        where: { id: prediction.id },
        data: { pointsAwarded: result.totalPoints },
      });

      // Update user total points
      await this.prisma.user.update({
        where: { id: prediction.userId },
        data: { totalPoints: { increment: result.totalPoints } },
      });

      // Create score history entry
      await this.prisma.scoreHistory.create({
        data: {
          userId: prediction.userId,
          matchId,
          pointsEarned: result.totalPoints,
          reason: `Match prediction: ${result.exactResultPoints > 0 ? 'EXACT' : result.winnerPoints > 0 ? 'WINNER' : result.differencePoints > 0 ? 'DIFF' : 'MISS'}`,
        },
      });

      // Upsert streak
      const anyCorrect = result.isWinnerCorrect || result.exactResultPoints > 0;
      const currentStreak = prediction.user.streak?.currentStreak ?? 0;
      await this.prisma.streak.upsert({
        where: { userId: prediction.userId },
        create: {
          userId: prediction.userId,
          currentStreak: anyCorrect ? 1 : 0,
          totalBonusEarned: result.streakBonusPoints,
        },
        update: {
          currentStreak: anyCorrect ? { increment: 1 } : 0,
          totalBonusEarned: { increment: result.streakBonusPoints },
        },
      });

      results.push({ userId: prediction.userId, ...result });
    }

    return results;
  }
}
