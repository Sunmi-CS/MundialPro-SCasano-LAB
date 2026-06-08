import { Controller, Get, Param } from '@nestjs/common';
import { StatsService } from './stats.service';

@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('ranking')
  getGlobalRanking() {
    return this.statsService.getGlobalRanking();
  }

  @Get('ranking/room/:roomId')
  getRoomRanking(@Param('roomId') roomId: string) {
    return this.statsService.getRoomRanking(roomId);
  }

  @Get('user/:userId')
  getUserStats(@Param('userId') userId: string) {
    return this.statsService.getUserStats(userId);
  }
}
