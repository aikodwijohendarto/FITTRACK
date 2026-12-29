import { AiModule } from './ai/ai.module';
import { AuthModule } from './auth/auth.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MembershipPlansModule } from './membership-plans/membership-plans.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, AuthModule, MembershipPlansModule, AiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
