import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { JwtGuard } from './jwt.guard';

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: () => {
        const secret = process.env.JWT_SECRET;
        if (!secret || secret.length < 32)
          throw new Error(
            'Set JWT_SECRET (at least 32 characters) in backend/.env',
          );
        const parsedExpires = Number(process.env.JWT_EXPIRES_IN ?? 900);
        const expiresIn =
          Number.isFinite(parsedExpires) && parsedExpires > 0
            ? Math.floor(parsedExpires)
            : 900;
        return {
          secret,
          signOptions: { expiresIn, algorithm: 'HS256' },
          verifyOptions: { algorithms: ['HS256'] },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [JwtGuard],
  exports: [JwtGuard, JwtModule],
})
export class AuthModule {}
