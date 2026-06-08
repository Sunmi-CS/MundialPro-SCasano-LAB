import { Controller, Get, Post, Param, Body, Patch } from '@nestjs/common';
import { MatchesService } from './matches.service';

@Controller('matches')
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Get()
  findAll() {
    return this.matchesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.matchesService.findOne(id);
  }

  @Post()
  create(@Body() body: any) {
    return this.matchesService.create(body);
  }

  @Patch(':id/result')
  updateResult(
    @Param('id') id: string,
    @Body() body: { homeGoals: number; awayGoals: number },
  ) {
    return this.matchesService.updateResult(id, body.homeGoals, body.awayGoals);
  }
}
