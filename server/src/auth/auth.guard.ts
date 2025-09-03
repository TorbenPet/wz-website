import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotAcceptableException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { getUserFromCache } from './auth.cache';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,
    private jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authCookie = request.cookies.jwt;

    if (!process.env.AUTH_SECRET) {
      throw new Error('No auth secret found.');
    }

    const payload = this.jwtService.verify(authCookie, {
      secret: process.env.AUTH_SECRET,
    });

    if (!authCookie) {
      throw new UnauthorizedException('Authorization cookie is missing');
    }

    if (!payload.acc || !payload.userId || !payload.role) {
      throw new NotAcceptableException('Malformed jwt');
    }

    let user = await getUserFromCache(payload.userId);

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    const { exp, ...authPayload } = payload;

    request.user = {
      ...authPayload,
      firstName: user.angestellterObj.vorname,
      lastName: user.angestellterObj.name,
    };

    return true; // Allow request to proceed
  }
}

export type AuthPayload = {
  acc: string;
  firstName: string;
  lastName: string;
  userId: number;
  role: string;
};

export interface AuthenticatedRequest extends Request {
  user: AuthPayload;
}
