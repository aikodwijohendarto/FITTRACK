import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';

export type AuthRequest = Request & { user: { id: number; email: string } };
@Injectable()
export class JwtGuard implements CanActivate {
  constructor(
    private jwt: JwtService,
    private db: PrismaService,
  ) {}
  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest<AuthRequest>();
    const token = /^Bearer (\S+)$/i.exec(req.headers.authorization ?? '')?.[1];
    if (!token) throw new UnauthorizedException();
    let id: number;
    try {
      const payload = await this.jwt.verifyAsync<{ sub: number }>(token);
      id = payload.sub;
    } catch {
      throw new UnauthorizedException();
    }
    if (!Number.isInteger(id)) throw new UnauthorizedException();
    const user = await this.db.user.findUnique({
      where: { id },
      select: { id: true, email: true },
    });
    if (!user) throw new UnauthorizedException();
    req.user = user;
    return true;
  }
}
