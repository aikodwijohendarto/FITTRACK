import { Controller, Get, Query } from '@nestjs/common';
import { QueryMembershipPlansDto } from './dto/query-membership-plans.dto';
import { MembershipPlansService } from './membership-plans.service';

@Controller('membership-plan-stats')
export class MembershipPlanStatsController {
  constructor(private readonly plans: MembershipPlansService) {}

  @Get()
  getStats() {
    return this.plans.getStats();
  }

  @Get('filter')
  filterPlans(@Query() query: QueryMembershipPlansDto) {
    return this.plans.filterPlans(query);
  }
}
