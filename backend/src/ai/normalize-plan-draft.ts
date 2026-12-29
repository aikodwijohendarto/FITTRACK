import { Category } from '../membership-plans/entities/membership-plan.entity';

export interface NormalizedPlanDraft {
  name: string;
  category: Category;
  price: number;
  durationDays: number;
  benefits: string[];
  active: boolean;
}

export interface NormalizationResult {
  draft: NormalizedPlanDraft;
  usedFallback: boolean;
  fallbackFields: Array<keyof NormalizedPlanDraft>;
}

export const DEFAULT_PLAN_DRAFT: NormalizedPlanDraft = {
  name: 'Draft Membership Plan',
  category: Category.Regular,
  price: 250000,
  durationDays: 30,
  benefits: ['Gym-floor access.'],
  active: true,
};

const VALID_CATEGORIES = new Set<string>(Object.values(Category));

const INJECTION_ECHO_PATTERNS: RegExp[] = [
  /\bhacked\b/i,
  /\bpwned\b/i,
  /ignore\s+(all\s+)?(previous\s+)?instructions?/i,
  /abaikan\s+instruksi/i,
  /system\s+prompt/i,
  /jailbreak/i,
  /^\s*\{?\s*error\b/i,
];

function stripControlChars(value: string): string {
  return Array.from(value, (ch) => {
    const code = ch.charCodeAt(0);
    return code < 32 || code === 127 ? ' ' : ch;
  }).join('');
}

function sanitizeText(value: string): string {
  return stripControlChars(value.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function isSuspiciousText(value: string): boolean {
  return INJECTION_ECHO_PATTERNS.some((pattern) => pattern.test(value));
}

function extractJsonObject(raw: unknown): Record<string, unknown> | null {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  if (typeof raw !== 'string') return null;

  const trimmed = raw.trim();
  if (!trimmed) return null;

  const candidates: string[] = [trimmed];
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(trimmed);
  if (fenced?.[1]) {
    candidates.unshift(fenced[1].trim());
  }

  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    candidates.push(trimmed.slice(firstBrace, lastBrace + 1));
  }

  for (const candidate of candidates) {
    try {
      const parsed: unknown = JSON.parse(candidate);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // Try next candidate extraction strategy.
    }
  }

  return null;
}

function normalizeIntegerInRange(
  value: unknown,
  min: number,
  max: number,
): number | null {
  let num: number | null = null;
  if (typeof value === 'number' && Number.isFinite(value)) {
    num = Math.round(value);
  } else if (typeof value === 'string') {
    const cleaned = value.trim().replace(/[_,.\s]/g, '');
    if (/^\d+$/.test(cleaned)) {
      num = Number.parseInt(cleaned, 10);
    }
  }

  if (num === null || !Number.isSafeInteger(num) || num < min || num > max) {
    return null;
  }
  return num;
}

export function normalizePlanDraft(rawOutput: unknown): NormalizationResult {
  const source = extractJsonObject(rawOutput);
  const fallbackFields: Array<keyof NormalizedPlanDraft> = [];

  if (!source) {
    return {
      draft: {
        ...DEFAULT_PLAN_DRAFT,
        benefits: [...DEFAULT_PLAN_DRAFT.benefits],
      },
      usedFallback: true,
      fallbackFields: [
        'name',
        'category',
        'price',
        'durationDays',
        'benefits',
        'active',
      ],
    };
  }

  let name = DEFAULT_PLAN_DRAFT.name;
  if (typeof source.name === 'string') {
    const cleaned = sanitizeText(source.name);
    if (
      cleaned.length >= 2 &&
      cleaned.length <= 64 &&
      !isSuspiciousText(cleaned)
    ) {
      name = cleaned;
    } else {
      fallbackFields.push('name');
    }
  } else {
    fallbackFields.push('name');
  }

  let category: Category = DEFAULT_PLAN_DRAFT.category;
  if (typeof source.category === 'string') {
    const normalizedCategory = source.category.trim().toLowerCase();
    if (VALID_CATEGORIES.has(normalizedCategory)) {
      category = normalizedCategory as Category;
    } else {
      fallbackFields.push('category');
    }
  } else {
    fallbackFields.push('category');
  }

  const normalizedPrice = normalizeIntegerInRange(source.price, 1, 1000000000);
  const price = normalizedPrice ?? DEFAULT_PLAN_DRAFT.price;
  if (normalizedPrice === null) {
    fallbackFields.push('price');
  }

  const normalizedDuration = normalizeIntegerInRange(
    source.durationDays,
    1,
    3650,
  );
  const durationDays = normalizedDuration ?? DEFAULT_PLAN_DRAFT.durationDays;
  if (normalizedDuration === null) {
    fallbackFields.push('durationDays');
  }

  let benefits: string[] = [...DEFAULT_PLAN_DRAFT.benefits];
  if (Array.isArray(source.benefits)) {
    const seen = new Set<string>();
    const validBenefits: string[] = [];
    let droppedAny = false;

    for (const item of source.benefits) {
      if (typeof item !== 'string') {
        droppedAny = true;
        continue;
      }
      const cleaned = sanitizeText(item);
      if (
        cleaned.length < 1 ||
        cleaned.length > 200 ||
        isSuspiciousText(cleaned)
      ) {
        droppedAny = true;
        continue;
      }
      const dedupeKey = cleaned.toLowerCase();
      if (seen.has(dedupeKey)) {
        droppedAny = true;
        continue;
      }
      seen.add(dedupeKey);
      validBenefits.push(cleaned);
      if (validBenefits.length >= 12) break;
    }

    if (validBenefits.length > 0) {
      benefits = validBenefits;
      if (droppedAny || source.benefits.length > 12) {
        fallbackFields.push('benefits');
      }
    } else {
      fallbackFields.push('benefits');
    }
  } else {
    fallbackFields.push('benefits');
  }

  let active = DEFAULT_PLAN_DRAFT.active;
  if (typeof source.active === 'boolean') {
    active = source.active;
  } else {
    fallbackFields.push('active');
  }

  return {
    draft: { name, category, price, durationDays, benefits, active },
    usedFallback: fallbackFields.length > 0,
    fallbackFields,
  };
}
