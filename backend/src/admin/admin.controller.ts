import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stats')
  getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  @Get('users')
  getUsers() {
    return this.adminService.getUsers();
  }

  @Patch('users/:id/role')
  updateUserRole(@Param('id') id: string, @Body('role') role: 'USER' | 'ADMIN') {
    return this.adminService.updateUserRole(id, role);
  }

  @Delete('users/:id')
  deleteUser(@Param('id') id: string) {
    return this.adminService.deleteUser(id);
  }

  @Get('matches')
  getMatches() {
    return this.adminService.getMatches();
  }

  @Get('rooms')
  getRooms() {
    return this.adminService.getRooms();
  }

  @Delete('rooms/:id')
  deleteRoom(@Param('id') id: string) {
    return this.adminService.deleteRoom(id);
  }

  @Get('teams')
  getTeams() {
    return this.adminService.getTeams();
  }

  @Post('teams')
  createTeam(@Body() body: { name: string; flag: string; group: string }) {
    return this.adminService.createTeam(body);
  }

  @Patch('teams/:id')
  updateTeam(@Param('id') id: string, @Body() body: any) {
    return this.adminService.updateTeam(id, body);
  }

  @Delete('teams/:id')
  deleteTeam(@Param('id') id: string) {
    return this.adminService.deleteTeam(id);
  }
}
