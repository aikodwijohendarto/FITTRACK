export enum Category {
  Regular = 'regular',
  Coaching = 'coaching',
  Student = 'student',
}

export class MembershipPlan {
  id!: number;
  name!: string;
  category!: Category;
  price!: number;
  durationDays!: number;
  benefits!: string[];
  active!: boolean;
}
