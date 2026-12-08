import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { Category } from '../entities/membership-plan.entity';

export class CreateMembershipPlanDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(2, 64)
  name!: string;

  @IsEnum(Category)
  category!: Category;

  @IsInt()
  @Min(1)
  @Max(1000000000)
  price!: number;

  @IsInt()
  @Min(1)
  @Max(3650)
  durationDays!: number;

  @Transform(({ value }: { value: unknown }) =>
    Array.isArray(value)
      ? value.map((item: unknown) =>
          typeof item === 'string' ? item.trim() : item,
        )
      : value,
  )
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(12)
  @IsString({ each: true })
  @Length(1, 200, { each: true })
  benefits!: string[];

  @IsBoolean()
  active!: boolean;
}
