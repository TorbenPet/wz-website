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
export class EnhancedAuthGuard implements CanActivate {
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

    // Check for missing cookie
    if (!authCookie) {
      throw new UnauthorizedException('Authorization cookie is missing');
    }

    let payload;
    try {
      payload = this.jwtService.verify(authCookie, {
        secret: process.env.AUTH_SECRET,
      });
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Token has expired');
      } else if (error.name === 'JsonWebTokenError') {
        throw new UnauthorizedException('Invalid token');
      }
      throw new UnauthorizedException('Token verification failed');
    }

    // Validate payload structure
    if (!payload.acc || !payload.userId || !payload.role) {
      throw new NotAcceptableException('Malformed jwt');
    }

    // Check token expiration with buffer
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now + 60) {
      // 60 second buffer
      throw new UnauthorizedException('Token is about to expire');
    }

    // Rate limiting per user
    const userKey = `auth_attempts_${payload.userId}`;
    // Implementation would require Redis or similar for distributed systems

    let user = await getUserFromCache(payload.userId);

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    // Check if user account is still active
    // TODO: implement user.isActive check in the user entity
    // Uncomment when user.isActive is implemented
    // if (!user.isActive) {
    //   throw new UnauthorizedException('User account is disabled');
    // }

    // Security headers
    const response = context.switchToHttp().getResponse();
    response.setHeader('X-Frame-Options', 'DENY');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('X-XSS-Protection', '1; mode=block');

    const { exp, ...authPayload } = payload;

    request.user = {
      ...authPayload,
      firstName: user.angestellterObj.vorname,
      lastName: user.angestellterObj.name,
    };

    return true;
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
