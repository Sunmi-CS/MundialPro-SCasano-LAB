import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { RoomsService } from './rooms.service';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Get()
  findAll() {
    return this.roomsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.roomsService.findOne(id);
  }

  @Post()
  create(@Body() body: { ownerId: string; name: string }) {
    return this.roomsService.create(body.ownerId, body.name);
  }

  @Post('join')
  join(@Body() body: { userId: string; invitationCode: string }) {
    return this.roomsService.join(body.userId, body.invitationCode);
  }
}
