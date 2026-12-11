export type TutorialStatus = 'draft' | 'published';

export type TutorialLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CategoryIconKey =
  | 'sun'
  | 'grid'
  | 'calculator'
  | 'ruler'
  | 'zap'
  | 'wallet'
  | 'trending-up'
  | 'battery'
  | 'cpu'
  | 'gauge'
  | 'compass'
  | 'wrench'
  | 'shield-check'
  | 'book-open';

export interface TutorialCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: CategoryIconKey;
  group: 'Fundamentals' | 'Calculators & Sizing' | 'Components & Systems' | 'Planning & Care';
}

export interface TutorialScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface TutorialStep {
  stepNumber: number;
  title: string;
  description: string;
  note?: string;
  screenshot?: TutorialScreenshot;
}

export interface TutorialInputField {
  fieldName: string;
  unit?: string;
  description: string;
  exampleValue?: string;
  required?: boolean;
}

export interface TutorialTable {
  title?: string;
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface TutorialFormula {
  label: string;
  expression: string;
  explanation?: string;
}

export interface TutorialExample {
  summary?: string;
  inputs?: { label: string; value: string }[];
  calculationSteps?: string[];
  outputSummary?: string;
  screenshot?: TutorialScreenshot;
}

export interface TutorialFaq {
  question: string;
  answer: string;
}

export interface TutorialEntry {
  id: string;
  slug: string;
  title: string;
  toolName: string;
  categorySlug: string;
  shortDescription: string;
  status: TutorialStatus;
  level: TutorialLevel;
  icon: CategoryIconKey;
  keywords: string[];

  // Author & dates
  author: string;
  publishedDate?: string;
  updatedDate?: string;
  readingTimeMinutes?: number;

  // Discovery flags
  featured?: boolean;
  popular?: boolean;
  beginnerFriendly?: boolean;

  // SEO fields
  seoTitle: string;
  metaDescription: string;

  // External solar tool link (render CTA ONLY when a real URL is supplied)
  actualToolUrl?: string;
  actualToolLabel?: string;

  // Hero or supporting screenshots provided by the author
  coverImage?: TutorialScreenshot;
  screenshots?: TutorialScreenshot[];

  // Section 8: Reusable Tutorial Detail Page Sections
  // Only sections with actual provided content will be displayed.
  introduction?: string[];
  whatIsThisTool?: string[];
  purposeOfTool?: string[];
  whenToUse?: string[];
  requirements?: string[];
  steps?: TutorialStep[];
  inputFields?: TutorialInputField[];
  formulas?: TutorialFormula[];
  tables?: TutorialTable[];
  exampleCalculation?: TutorialExample;
  understandingResult?: string[];
  commonMistakes?: string[];
  tipsForBetterResults?: string[];
  mainContent?: { heading: string; paragraphs: string[] }[];
  faqs?: TutorialFaq[];
  relatedSlugs?: string[];
}

export interface SiteFaq {
  id: string;
  question: string;
  answer: string;
}

export interface NetworkWebsite {
  name: string;
  domain: string;
  url: string;
  role: string;
  description: string;
  isCurrent?: boolean;
}
