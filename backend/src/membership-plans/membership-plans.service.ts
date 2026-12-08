import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateMembershipPlanDto } from './dto/create-membership-plan.dto';
import { UpdateMembershipPlanDto } from './dto/update-membership-plan.dto';
import { MembershipPlan } from './entities/membership-plan.entity';
import { initialPlans } from './initial-plans';

@Injectable()
export class MembershipPlansService {
  private readonly plans: MembershipPlan[] = structuredClone(initialPlans);
  private nextId = Math.max(...this.plans.map((plan) => plan.id)) + 1;

  findAll() {
    return this.plans;
  }

  findOne(id: number) {
    const plan = this.plans.find((item) => item.id === id);
    if (!plan) throw new NotFoundException('Membership plan not found.');
    return plan;
  }

  private checkName(plan: CreateMembershipPlanDto, exceptId?: number) {
    const duplicate = this.plans.some(
      (item) =>
        item.id !== exceptId &&
        item.category === plan.category &&
        item.name.toLowerCase() === plan.name.toLowerCase(),
    );
    if (duplicate)
      throw new ConflictException(
        'This category already has a plan with that name.',
      );
  }

  create(data: CreateMembershipPlanDto) {
    this.checkName(data);
    const plan = { ...data, id: this.nextId++ };
    this.plans.push(plan);
    return plan;
  }

  update(id: number, changes: UpdateMembershipPlanDto) {
    const plan = this.findOne(id);
    const updated = { ...plan, ...changes };
    this.checkName(updated, id);
    Object.assign(plan, updated);
    return plan;
  }

  remove(id: number) {
    const plan = this.findOne(id);
    this.plans.splice(this.plans.indexOf(plan), 1);
  }
}
