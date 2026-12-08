import { Module } from '@nestjs/common';
import { MembershipPlanStatsController } from './membership-plan-stats.controller';
import { MembershipPlansController } from './membership-plans.controller';
import { MembershipPlansService } from './membership-plans.service';

@Module({
  controllers: [MembershipPlansController, MembershipPlanStatsController],
  providers: [MembershipPlansService],
})
export class MembershipPlansModule {}
