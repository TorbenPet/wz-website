import { Controller, Post, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';
import { createCustomLogger } from 'src/logging/winston';

@Controller('auth')
export class AuthController {
  private readonly logger: any;

  constructor(private readonly configService: ConfigService) {
    this.logger = createCustomLogger('auth.controller', this.configService);
  }

  @Post('logout')
  logout(@Res() res: Response) {
    this.logger.info('User logout requested', {
      user: 'unknown', // We don't have user context in logout
      userAgent: res.req.headers['user-agent'],
      ip: res.req.ip,
    });

    try {
      res.clearCookie('jwt', {
        httpOnly: true,
        secure: process.env.NODE_ENV != 'development',
        // sameSite: 'none',
        domain:
          process.env.NODE_ENV != 'development'
            ? '.mcsys.de'
            : '192.168.185.26',
        path: '/',
      });

      this.logger.info('User logged out successfully', {
        user: 'unknown',
        ip: res.req.ip,
      });

      return res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
      this.logger.error('Logout failed', {
        user: 'unknown',
        error: error.message,
        stack: error.stack,
        ip: res.req.ip,
      });
      throw error;
    }
  }
}
