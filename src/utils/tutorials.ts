import { CATEGORY_BY_SLUG } from '../content/categories';
import { TUTORIALS } from '../content/tutorials';
import type { TutorialEntry } from '../types/content';

export function getTutorialBySlug(slug: string | undefined): TutorialEntry | undefined {
  if (!slug) return undefined;
  return TUTORIALS.find((t) => t.slug === slug);
}

export function getCategoryName(categorySlug: string): string {
  return CATEGORY_BY_SLUG[categorySlug]?.name ?? 'Solar Guides';
}

export function getCategoryShortName(categorySlug: string): string {
  return CATEGORY_BY_SLUG[categorySlug]?.shortName ?? 'Solar Guides';
}

export function getTutorialCountByCategory(categorySlug: string): number {
  return TUTORIALS.filter((t) => t.categorySlug === categorySlug).length;
}

export function getPublishedTutorials(): TutorialEntry[] {
  return TUTORIALS.filter((t) => t.status === 'published');
}

export function searchTutorials(
  query: string,
  options?: {
    categorySlug?: string;
    status?: 'all' | 'published' | 'draft';
    level?: 'all' | 'Beginner' | 'Intermediate' | 'Advanced';
  },
): TutorialEntry[] {
  const normalized = query.trim().toLowerCase();
  const categorySlug = options?.categorySlug;
  const status = options?.status ?? 'all';
  const level = options?.level ?? 'all';

  return TUTORIALS.filter((tutorial) => {
    if (categorySlug && categorySlug !== 'all' && tutorial.categorySlug !== categorySlug) {
      return false;
    }
    if (status !== 'all' && tutorial.status !== status) {
      return false;
    }
    if (level !== 'all' && tutorial.level !== level) {
      return false;
    }

    if (!normalized) {
      return true;
    }

    const category = CATEGORY_BY_SLUG[tutorial.categorySlug];
    const searchable = [
      tutorial.title,
      tutorial.toolName,
      tutorial.shortDescription,
      tutorial.slug.replace(/-/g, ' '),
      category?.name ?? '',
      category?.description ?? '',
      ...tutorial.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return normalized.split(/\s+/).every((token) => searchable.includes(token));
  });
}

export function getRelatedTutorials(tutorial: TutorialEntry, limit = 3): TutorialEntry[] {
  const result: TutorialEntry[] = [];
  const seen = new Set<string>([tutorial.slug]);

  if (tutorial.relatedSlugs) {
    for (const slug of tutorial.relatedSlugs) {
      const match = TUTORIALS.find((item) => item.slug === slug);
      if (match && !seen.has(match.slug)) {
        result.push(match);
        seen.add(match.slug);
      }
      if (result.length >= limit) return result;
    }
  }

  for (const item of TUTORIALS) {
    if (!seen.has(item.slug) && item.categorySlug === tutorial.categorySlug) {
      result.push(item);
      seen.add(item.slug);
    }
    if (result.length >= limit) return result;
  }

  for (const item of TUTORIALS) {
    if (!seen.has(item.slug)) {
      result.push(item);
      seen.add(item.slug);
    }
    if (result.length >= limit) return result;
  }

  return result;
}
