import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthUser } from './auth/auth.service';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getCurrentUser(user: AuthUser) {
    const demo = this.configService.get('DEMO') === 'true';
    return { user, demo };
  }
}
