import type { TutorialEntry } from '../types/content';
import { SITE_CONFIG } from './siteConfig';

/**
 * RajSolarBox.info Tutorial Registry
 *
 * AUTHORING WORKFLOW FOR RAJ SINGH SENGAR:
 * 1. Keep entries as `status: 'draft'` while writing content. Drafts are automatically
 *    excluded from /sitemap.xml and marked `noindex, nofollow`.
 * 2. Populate only the sections that apply to a tutorial (introduction, whatIsThisTool,
 *    purposeOfTool, whenToUse, requirements, steps, inputFields, formulas, tables,
 *    exampleCalculation, understandingResult, commonMistakes, tipsForBetterResults,
 *    screenshots, faqs, actualToolUrl). Empty/undefined sections are never rendered.
 * 3. Add `actualToolUrl` ONLY with the verified destination URL you want the
 *    "Visit Actual Solar Tool" button to open.
 * 4. Change `status` from `'draft'` to `'published'` and set `publishedDate` when ready.
 *
 * INITIAL STATE: Strictly 4 draft-ready entries with no fabricated usage instructions,
 * calculations, screenshots, or placeholder tool URLs.
 */
export const TUTORIALS: TutorialEntry[] = [
  {
    id: 'tut-solar-panel-size-calculator',
    slug: 'how-to-use-solar-panel-size-calculator',
    title: 'How to Use a Solar Panel Size Calculator',
    toolName: 'Solar Panel Size Calculator',
    categorySlug: 'solar-panel-size-guides',
    shortDescription:
      'Draft tutorial entry prepared for step-by-step guidance on using a Solar Panel Size Calculator.',
    status: 'draft',
    level: 'Beginner',
    icon: 'ruler',
    keywords: [
      'solar panel size calculator',
      'solar panel sizing guide',
      'panel wattage tutorial',
      'how many solar panels',
      'rajsolarbox',
    ],
    author: SITE_CONFIG.founder,
    featured: true,
    popular: true,
    beginnerFriendly: true,
    seoTitle: 'How to Use a Solar Panel Size Calculator | RajSolarBox.info',
    metaDescription:
      'Step-by-step tutorial framework for learning how to use a Solar Panel Size Calculator on RajSolarBox.info.',
    relatedSlugs: [
      'how-to-use-solar-system-size-calculator',
      'how-to-calculate-solar-panel-electricity-generation',
      'how-to-use-solar-battery-backup-calculator',
    ],
  },
  {
    id: 'tut-solar-system-size-calculator',
    slug: 'how-to-use-solar-system-size-calculator',
    title: 'How to Use a Solar System Size Calculator',
    toolName: 'Solar System Size Calculator',
    categorySlug: 'solar-system-calculators',
    shortDescription:
      'Draft tutorial entry prepared for step-by-step guidance on using a Solar System Size Calculator.',
    status: 'draft',
    level: 'Beginner',
    icon: 'calculator',
    keywords: [
      'solar system size calculator',
      'kw solar sizing guide',
      'home solar system calculator tutorial',
      'system capacity guide',
      'rajsolarbox',
    ],
    author: SITE_CONFIG.founder,
    featured: true,
    popular: true,
    beginnerFriendly: true,
    seoTitle: 'How to Use a Solar System Size Calculator | RajSolarBox.info',
    metaDescription:
      'Step-by-step tutorial framework for learning how to use a Solar System Size Calculator on RajSolarBox.info.',
    relatedSlugs: [
      'how-to-use-solar-panel-size-calculator',
      'how-to-use-solar-battery-backup-calculator',
      'how-to-calculate-solar-panel-electricity-generation',
    ],
  },
  {
    id: 'tut-solar-battery-backup-calculator',
    slug: 'how-to-use-solar-battery-backup-calculator',
    title: 'How to Use a Solar Battery Backup Calculator',
    toolName: 'Solar Battery Backup Calculator',
    categorySlug: 'solar-battery-guides',
    shortDescription:
      'Draft tutorial entry prepared for step-by-step guidance on using a Solar Battery Backup Calculator.',
    status: 'draft',
    level: 'Intermediate',
    icon: 'battery',
    keywords: [
      'solar battery backup calculator',
      'battery backup time tutorial',
      'solar battery sizing guide',
      'inverter battery guide',
      'rajsolarbox',
    ],
    author: SITE_CONFIG.founder,
    featured: true,
    popular: true,
    beginnerFriendly: false,
    seoTitle: 'How to Use a Solar Battery Backup Calculator | RajSolarBox.info',
    metaDescription:
      'Step-by-step tutorial framework for learning how to use a Solar Battery Backup Calculator on RajSolarBox.info.',
    relatedSlugs: [
      'how-to-use-solar-system-size-calculator',
      'how-to-use-solar-panel-size-calculator',
      'how-to-calculate-solar-panel-electricity-generation',
    ],
  },
  {
    id: 'tut-solar-panel-electricity-generation',
    slug: 'how-to-calculate-solar-panel-electricity-generation',
    title: 'How to Calculate Solar Panel Electricity Generation',
    toolName: 'Solar Panel Electricity Generation Calculator',
    categorySlug: 'solar-electricity-generation',
    shortDescription:
      'Draft tutorial entry prepared for step-by-step guidance on calculating solar panel electricity generation.',
    status: 'draft',
    level: 'Beginner',
    icon: 'zap',
    keywords: [
      'solar panel electricity generation',
      'solar kwh output guide',
      'daily solar production tutorial',
      'solar power output calculation',
      'rajsolarbox',
    ],
    author: SITE_CONFIG.founder,
    featured: true,
    popular: true,
    beginnerFriendly: true,
    seoTitle: 'How to Calculate Solar Panel Electricity Generation | RajSolarBox.info',
    metaDescription:
      'Step-by-step tutorial framework for learning how to calculate solar panel electricity generation on RajSolarBox.info.',
    relatedSlugs: [
      'how-to-use-solar-panel-size-calculator',
      'how-to-use-solar-system-size-calculator',
      'how-to-use-solar-battery-backup-calculator',
    ],
  },
];
