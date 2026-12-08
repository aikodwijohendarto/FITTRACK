import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PlanCategory, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMembershipPlanDto } from './dto/create-membership-plan.dto';
import { QueryMembershipPlansDto } from './dto/query-membership-plans.dto';
import { UpdateMembershipPlanDto } from './dto/update-membership-plan.dto';
import { Category, MembershipPlan } from './entities/membership-plan.entity';

const planSelect = {
  id: true,
  name: true,
  category: true,
  price: true,
  durationDays: true,
  benefits: true,
  active: true,
} satisfies Prisma.MembershipPlanSelect;

type SelectedPlan = Prisma.MembershipPlanGetPayload<{
  select: typeof planSelect;
}>;

function toEntity(plan: SelectedPlan): MembershipPlan {
  return {
    ...plan,
    category: plan.category as Category,
  };
}

@Injectable()
export class MembershipPlansService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<MembershipPlan[]> {
    const plans = await this.prisma.membershipPlan.findMany({
      select: planSelect,
      orderBy: { id: 'asc' },
    });
    return plans.map(toEntity);
  }

  async findOne(id: number): Promise<MembershipPlan> {
    const plan = await this.prisma.membershipPlan.findUnique({
      where: { id },
      select: planSelect,
    });
    if (!plan) {
      throw new NotFoundException('Membership plan not found.');
    }
    return toEntity(plan);
  }

  private async checkName(
    category: PlanCategory,
    name: string,
    exceptId?: number,
  ): Promise<void> {
    const duplicate = await this.prisma.membershipPlan.findFirst({
      where: {
        category,
        name: { equals: name, mode: 'insensitive' },
        ...(exceptId !== undefined ? { id: { not: exceptId } } : {}),
      },
      select: { id: true },
    });
    if (duplicate) {
      throw new ConflictException(
        'This category already has a plan with that name.',
      );
    }
  }

  async create(data: CreateMembershipPlanDto): Promise<MembershipPlan> {
    const category = data.category as PlanCategory;
    await this.checkName(category, data.name);

    try {
      const created = await this.prisma.membershipPlan.create({
        data: {
          name: data.name,
          category,
          price: data.price,
          durationDays: data.durationDays,
          benefits: data.benefits,
          active: data.active,
        },
        select: planSelect,
      });
      return toEntity(created);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'This category already has a plan with that name.',
        );
      }
      throw error;
    }
  }

  async update(
    id: number,
    changes: UpdateMembershipPlanDto,
  ): Promise<MembershipPlan> {
    const existing = await this.findOne(id);
    const nextCategory = (changes.category ??
      existing.category) as PlanCategory;
    const nextName = changes.name ?? existing.name;
    await this.checkName(nextCategory, nextName, id);

    try {
      const updated = await this.prisma.membershipPlan.update({
        where: { id },
        data: {
          ...(changes.name !== undefined ? { name: changes.name } : {}),
          ...(changes.category !== undefined
            ? { category: changes.category }
            : {}),
          ...(changes.price !== undefined ? { price: changes.price } : {}),
          ...(changes.durationDays !== undefined
            ? { durationDays: changes.durationDays }
            : {}),
          ...(changes.benefits !== undefined
            ? { benefits: changes.benefits }
            : {}),
          ...(changes.active !== undefined ? { active: changes.active } : {}),
        },
        select: planSelect,
      });
      return toEntity(updated);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'This category already has a plan with that name.',
        );
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Membership plan not found.');
      }
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    try {
      await this.prisma.membershipPlan.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Membership plan not found.');
      }
      throw error;
    }
  }

  async filterPlans(query: QueryMembershipPlansDto): Promise<{
    count: number;
    filters: QueryMembershipPlansDto;
    data: MembershipPlan[];
  }> {
    const where: Prisma.MembershipPlanWhereInput = {};

    if (query.category !== undefined) {
      where.category = query.category;
    }
    if (query.active !== undefined) {
      where.active = query.active;
    }
    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      where.price = {
        ...(query.minPrice !== undefined ? { gte: query.minPrice } : {}),
        ...(query.maxPrice !== undefined ? { lte: query.maxPrice } : {}),
      };
    }
    if (query.search) {
      where.name = { contains: query.search, mode: 'insensitive' };
    }

    const plans = await this.prisma.membershipPlan.findMany({
      where,
      select: planSelect,
      orderBy: { id: 'asc' },
    });

    return {
      count: plans.length,
      filters: query,
      data: plans.map(toEntity),
    };
  }

  async getStats() {
    const [totalPlans, activePlans, aggregate, grouped] = await Promise.all([
      this.prisma.membershipPlan.count(),
      this.prisma.membershipPlan.count({ where: { active: true } }),
      this.prisma.membershipPlan.aggregate({
        _min: { price: true },
        _max: { price: true },
        _avg: { price: true },
      }),
      this.prisma.membershipPlan.groupBy({
        by: ['category'],
        _count: { _all: true },
        _min: { price: true },
        _max: { price: true },
        _avg: { price: true },
        orderBy: { category: 'asc' },
      }),
    ]);

    return {
      totalPlans,
      activePlans,
      inactivePlans: totalPlans - activePlans,
      priceSummary: {
        min: aggregate._min.price ?? 0,
        max: aggregate._max.price ?? 0,
        average: Math.round(aggregate._avg.price ?? 0),
      },
      byCategory: grouped.map((item) => ({
        category: item.category,
        count: item._count._all,
        minPrice: item._min.price ?? 0,
        maxPrice: item._max.price ?? 0,
        averagePrice: Math.round(item._avg.price ?? 0),
      })),
    };
  }
}
