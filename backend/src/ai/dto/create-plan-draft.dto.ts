import { Transform } from 'class-transformer';
import { IsString, Length } from 'class-validator';

export class CreatePlanDraftDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(10, 500, {
    message: 'Brief must be between 10 and 500 characters.',
  })
  prompt!: string;
}
