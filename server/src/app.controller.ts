import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthGuard } from './auth/auth.guard';
import { AuthenticatedRequest } from './auth/auth.service';

@UseGuards(AuthGuard)
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  async getCurrentUser(@Req() req: AuthenticatedRequest) {
    return this.appService.getCurrentUser(req.user);
  }
}
