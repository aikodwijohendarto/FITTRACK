import {
  BadRequestException,
  Body,
  Controller,
  Post,
  Get,
  UseGuards,
  HttpCode,
  Req,
  ConflictException,
  ForbiddenException,
  UnauthorizedException,
  Header,
} from '@nestjs/common';
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { JwtGuard, type AuthRequest } from './jwt.guard';

class Credentials {
  @IsEmail() @MaxLength(254) email!: string;
  @IsString() @MinLength(8) password!: string;
}
class Registration extends Credentials {
  @IsString() @MinLength(1) invite!: string;
}
@Controller('auth')
export class AuthController {
  constructor(
    private db: PrismaService,
    private jwt: JwtService,
  ) {}
  @Post('register')
  async register(@Body() data: Registration) {
    if (Buffer.byteLength(data.password) > 72)
      throw new BadRequestException('Password exceeds 72 bytes.');
    if (
      !process.env.MANAGER_INVITE ||
      data.invite !== process.env.MANAGER_INVITE
    )
      throw new ForbiddenException('Invalid manager invite.');
    const passwordHash = await bcrypt.hash(data.password, 12);
    try {
      return await this.db.user.create({
        data: { email: data.email.toLowerCase(), passwordHash },
        select: { id: true, email: true },
      });
    } catch (e) {
      if (
        e instanceof Prisma.PrismaClientKnownRequestError &&
        e.code === 'P2002'
      )
        throw new ConflictException('Email already registered.');
      throw e;
    }
  }
  @Post('login')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  async login(@Body() data: Credentials) {
    if (Buffer.byteLength(data.password) > 72)
      throw new BadRequestException('Password exceeds 72 bytes.');
    const user = await this.db.user.findUnique({
      where: { email: data.email.toLowerCase() },
    });
    if (!user || !(await bcrypt.compare(data.password, user.passwordHash)))
      throw new UnauthorizedException('Invalid email or password.');
    return { accessToken: await this.jwt.signAsync({ sub: user.id }) };
  }
  @Get('me')
  @UseGuards(JwtGuard)
  @Header('Cache-Control', 'no-store')
  me(@Req() req: AuthRequest) {
    return req.user;
  }
}
