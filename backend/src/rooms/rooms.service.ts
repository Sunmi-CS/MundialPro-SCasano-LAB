import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { randomBytes } from 'crypto';

@Injectable()
export class RoomsService {
  constructor(private prisma: PrismaService) {}

  async create(ownerId: string, name: string) {
    const invitationCode = randomBytes(4).toString('hex').toUpperCase();
    return this.prisma.room.create({
      data: { name, ownerId, invitationCode },
    });
  }

  findAll() {
    return this.prisma.room.findMany({
      include: { owner: { select: { id: true, name: true, email: true } }, members: true },
    });
  }

  findOne(id: string) {
    return this.prisma.room.findUniqueOrThrow({
      where: { id },
      include: {
        owner: { select: { id: true, name: true } },
        members: { include: { user: { select: { id: true, name: true, totalPoints: true } } } },
      },
    });
  }

  async join(userId: string, invitationCode: string) {
    const room = await this.prisma.room.findUniqueOrThrow({ where: { invitationCode } });
    const existing = await this.prisma.roomMember.findUnique({
      where: { roomId_userId: { roomId: room.id, userId } },
    });
    if (existing) throw new ConflictException('Already a member of this room');
    return this.prisma.roomMember.create({ data: { roomId: room.id, userId } });
  }
}
