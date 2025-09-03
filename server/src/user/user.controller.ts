import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { UserService } from './user.service';

@UseGuards(AuthGuard)
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('group/:id')
  async getUserGroup(@Param('id') id: number) {
    return this.userService.getUserGroup(id);
  }

  @Get('')
  async getUsers() {
    return this.userService.getUsers();
  }

  @Get('groups')
  async getGroups() {
    return this.userService.getGroups();
  }

  @Get('groupController/group/:id')
  async getGroupController(@Param('id') id: number) {
    return this.userService.getGroupForGroupController(id);
  }

  @Get('groupController/user/:id')
  async getUserController(@Param('id') id: number) {
    return this.userService.getUserForGroupController(id);
  }

  @Get('toggleGroupMember/:userId/:groupId')
  async toggleGroupMember(
    @Param('userId') userId: number,
    @Param('groupId') groupId: number,
  ) {
    return this.userService.toggleUserGroupMembership(userId, groupId);
  }

  @Get(':id/group')
  async getUserWithMembers(@Param('id') id: number) {
    return this.userService.getUserForGroupController(id);
  }
}
