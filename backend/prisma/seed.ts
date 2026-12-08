import 'dotenv/config';
import { PlanCategory, PrismaClient } from '@prisma/client';
import { initialPlans } from '../src/membership-plans/initial-plans';

const prisma = new PrismaClient();

async function main() {
  let inserted = 0;
  let skipped = 0;

  for (const plan of initialPlans) {
    const category = plan.category as PlanCategory;
    const existing = await prisma.membershipPlan.findFirst({
      where: {
        category,
        name: { equals: plan.name, mode: 'insensitive' },
      },
      select: { id: true },
    });

    if (existing) {
      skipped += 1;
      continue;
    }

    await prisma.membershipPlan.create({
      data: {
        name: plan.name,
        category,
        price: plan.price,
        durationDays: plan.durationDays,
        benefits: plan.benefits,
        active: plan.active,
      },
    });
    inserted += 1;
  }

  const total = await prisma.membershipPlan.count();
  console.log(
    `Seed finished: ${inserted} inserted, ${skipped} skipped. Total membership plans: ${total}.`,
  );
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
