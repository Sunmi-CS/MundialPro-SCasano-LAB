import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { PredictionsService } from './predictions.service';

@Controller('predictions')
export class PredictionsController {
  constructor(private readonly predictionsService: PredictionsService) {}

  @Post()
  create(@Body() body: { userId: string; matchId: string; predictedHomeGoals: number; predictedAwayGoals: number }) {
    return this.predictionsService.create(body.userId, body.matchId, body.predictedHomeGoals, body.predictedAwayGoals);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.predictionsService.findByUser(userId);
  }

  @Post('evaluate/:matchId')
  evaluateMatch(@Param('matchId') matchId: string) {
    return this.predictionsService.evaluateMatch(matchId);
  }
}
