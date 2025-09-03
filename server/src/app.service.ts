import { Inject, Injectable } from '@nestjs/common';
import { AuthPayload } from './auth/auth.guard';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(@Inject() private configService: ConfigService) {}

  async getHello(user: AuthPayload): Promise<string> {
    const demo = this.configService.get('DEMO') === 'true';
    console.log('demo: ', demo, this.configService.get('NODE_ENV'));
    return JSON.stringify({
      msg: 'Hello World!',
      user: {
        acc: user.acc,
        lastName: user.lastName,
        firstName: user.firstName,
      },
      demo,
    });
  }
}
