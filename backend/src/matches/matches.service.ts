import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MatchStatus } from '@prisma/client';

@Injectable()
export class MatchesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.match.findMany({
      include: { homeTeam: true, awayTeam: true },
      orderBy: { matchDate: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.match.findUniqueOrThrow({
      where: { id },
      include: { homeTeam: true, awayTeam: true, predictions: true },
    });
  }

  create(data: any) {
    return this.prisma.match.create({ data });
  }

  updateResult(id: string, homeGoals: number, awayGoals: number) {
    return this.prisma.match.update({
      where: { id },
      data: { homeGoals, awayGoals, status: MatchStatus.FINISHED },
    });
  }
}
