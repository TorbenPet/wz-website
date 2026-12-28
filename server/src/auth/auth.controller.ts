import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';
import { AuthGuard } from './auth.guard';
import { CoworkerGuard } from './coworker.guard';
import { AuthenticatedRequest, AuthService } from './auth.service';
import {
  AcceptInvitationDto,
  CreateClientInvitationDto,
  CreateCoworkerInvitationDto,
  LoginDto,
} from './auth.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Post('bootstrap-coworker')
  @HttpCode(202)
  bootstrapCoworker(
    @Body() body: CreateCoworkerInvitationDto,
    @Headers('x-initial-coworker-token') setupToken: string | undefined,
  ) {
    return this.authService.bootstrapCoworker(body, setupToken);
  }

  @Post('coworker-invitations')
  @HttpCode(202)
  @UseGuards(AuthGuard, CoworkerGuard)
  createCoworkerInvitation(
    @Body() body: CreateCoworkerInvitationDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.authService.createCoworkerInvitation(body, request.user);
  }

  @Post('client-invitations')
  @HttpCode(202)
  @UseGuards(AuthGuard, CoworkerGuard)
  createClientInvitation(
    @Body() body: CreateClientInvitationDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.authService.createClientInvitation(body, request.user);
  }

  @Post('accept-invitation')
  async acceptInvitation(
    @Body() body: AcceptInvitationDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.acceptInvitation(body);
    this.setSessionCookie(response, result.token, result.expiresAt);
    return { user: result.user };
  }

  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.login(body);
    this.setSessionCookie(response, result.token, result.expiresAt);
    return { user: result.user };
  }

  @Get('me')
  @UseGuards(AuthGuard)
  getCurrentUser(@Req() request: AuthenticatedRequest) {
    return { user: request.user };
  }

  @Post('logout')
  @HttpCode(200)
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    await this.authService.logout(request.cookies?.wz_session);
    response.clearCookie('wz_session', this.cookieOptions());
    return { message: 'Logged out' };
  }

  private setSessionCookie(response: Response, token: string, expiresAt: Date) {
    response.cookie('wz_session', token, {
      ...this.cookieOptions(),
      expires: expiresAt,
    });
  }

  private cookieOptions() {
    return {
      httpOnly: true,
      secure: this.configService.get('NODE_ENV') === 'production',
      sameSite: 'lax' as const,
      path: '/',
    };
  }
}
