import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MembershipPlansModule } from './membership-plans/membership-plans.module';

@Module({
  imports: [MembershipPlansModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
