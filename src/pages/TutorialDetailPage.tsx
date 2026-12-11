import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  ExternalLink,
  FileClock,
  Lightbulb,
  Share2,
  X,
} from 'lucide-react';
import { CATEGORY_BY_SLUG } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { getRelatedTutorials, getTutorialBySlug } from '../utils/tutorials';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/CategoryIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import { TutorialCard } from '../components/TutorialCard';
import { NotFoundPage } from './NotFoundPage';
import type { TutorialScreenshot } from '../types/content';

interface TocSection {
  id: string;
  label: string;
}

export function TutorialDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tutorial = getTutorialBySlug(slug);
  const { isBookmarked, toggleBookmark } = useAppPreferences();

  const [copiedLink, setCopiedLink] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<TutorialScreenshot | null>(null);

  const category = tutorial ? CATEGORY_BY_SLUG[tutorial.categorySlug] : undefined;
  const relatedTutorials = useMemo(
    () => (tutorial ? getRelatedTutorials(tutorial, 3) : []),
    [tutorial],
  );

  // Build On-This-Page TOC strictly from sections that actually contain author-provided content
  const activeSections = useMemo<TocSection[]>(() => {
    if (!tutorial) return [];
    const list: TocSection[] = [];
    if (tutorial.introduction?.length) list.push({ id: 'introduction', label: 'Introduction' });
    if (tutorial.whatIsThisTool?.length)
      list.push({ id: 'what-is-this-tool', label: 'What Is This Tool?' });
    if (tutorial.purposeOfTool?.length)
      list.push({ id: 'purpose-of-tool', label: 'Purpose of the Tool' });
    if (tutorial.whenToUse?.length)
      list.push({ id: 'when-to-use', label: 'When Should You Use It?' });
    if (tutorial.requirements?.length)
      list.push({ id: 'requirements', label: 'Requirements Before Starting' });
    if (tutorial.steps?.length)
      list.push({ id: 'step-by-step', label: 'Step-by-Step Usage Instructions' });
    if (tutorial.inputFields?.length)
      list.push({ id: 'input-fields', label: 'Input Field Explanation' });
    if (tutorial.formulas?.length) list.push({ id: 'formulas', label: 'Formulas' });
    if (tutorial.tables?.length) list.push({ id: 'reference-tables', label: 'Reference Tables' });
    if (tutorial.exampleCalculation)
      list.push({ id: 'example-calculation', label: 'Example Calculation' });
    if (tutorial.understandingResult?.length)
      list.push({ id: 'understanding-result', label: 'Understanding the Result' });
    if (tutorial.mainContent?.length) {
      tutorial.mainContent.forEach((block, index) => {
        list.push({ id: `section-${index + 1}`, label: block.heading });
      });
    }
    if (tutorial.commonMistakes?.length)
      list.push({ id: 'common-mistakes', label: 'Common Mistakes' });
    if (tutorial.tipsForBetterResults?.length)
      list.push({ id: 'tips-better-results', label: 'Tips for Better Results' });
    if (tutorial.screenshots?.length) list.push({ id: 'screenshots', label: 'Screenshots' });
    if (tutorial.faqs?.length) list.push({ id: 'tutorial-faqs', label: 'Frequently Asked Questions' });
    if (relatedTutorials.length) list.push({ id: 'related-tutorials', label: 'Related Tutorials' });
    return list;
  }, [tutorial, relatedTutorials.length]);

  const hasAuthoredBody = activeSections.some((sec) => sec.id !== 'related-tutorials');

  const structuredData = useMemo(() => {
    if (!tutorial) return undefined;
    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'All Tutorials',
            item: `${SITE_CONFIG.domain}/tutorials`,
          },
          ...(category
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: category.name,
                  item: `${SITE_CONFIG.domain}/category/${category.slug}`,
                },
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: tutorial.title,
                  item: `${SITE_CONFIG.domain}/tutorial/${tutorial.slug}`,
                },
              ]
            : [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: tutorial.title,
                  item: `${SITE_CONFIG.domain}/tutorial/${tutorial.slug}`,
                },
              ]),
        ],
      },
    ];

    if (tutorial.status === 'published') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: tutorial.title,
        description: tutorial.metaDescription,
        author: {
          '@type': 'Person',
          name: tutorial.author,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.parentBrand,
        },
        ...(tutorial.publishedDate ? { datePublished: tutorial.publishedDate } : {}),
        ...(tutorial.updatedDate ? { dateModified: tutorial.updatedDate } : {}),
        mainEntityOfPage: `${SITE_CONFIG.domain}/tutorial/${tutorial.slug}`,
      });
    }

    if (tutorial.faqs?.length) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: tutorial.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    return schemas;
  }, [tutorial, category]);

  usePageSeo({
    title: tutorial ? tutorial.seoTitle : 'Tutorial Not Found | RajSolarBox.info',
    description: tutorial
      ? tutorial.metaDescription
      : 'The requested solar tutorial could not be found on RajSolarBox.info.',
    canonicalPath: tutorial ? `/tutorial/${tutorial.slug}` : '/tutorials',
    ogType: tutorial?.status === 'published' ? 'article' : 'website',
    noIndex: !tutorial || tutorial.status !== 'published',
    structuredData,
  });

  if (!tutorial) {
    return <NotFoundPage />;
  }

  const saved = isBookmarked(tutorial.slug);
  const isDraft = tutorial.status === 'draft';

  const handleShareCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'All Tutorials', to: '/tutorials' },
          ...(category ? [{ label: category.name, to: `/category/${category.slug}` }] : []),
          { label: tutorial.title },
        ]}
      />

      {/* Article Header Block */}
      <header className="rounded-3xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-10 mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B5E52] dark:text-[#96AE9F]">
            {category && (
              <Link
                to={`/category/${category.slug}`}
                className="font-semibold text-[#059669] dark:text-[#34D399] hover:underline"
              >
                {category.name}
              </Link>
            )}
            <span aria-hidden="true">·</span>
            <span>{tutorial.level}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                isDraft
                  ? 'font-semibold text-[#B45309] dark:text-[#FACC15]'
                  : 'text-[#059669] dark:text-[#34D399] font-semibold'
              }
            >
              {isDraft ? 'Draft Status' : 'Published Guide'}
            </span>
            {tutorial.readingTimeMinutes && (
              <>
                <span aria-hidden="true">·</span>
                <span>{tutorial.readingTimeMinutes} min read</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark(tutorial.slug)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                saved
                  ? 'bg-[#F97316]/12 border-[#F97316]/40 text-[#C2410C] dark:text-[#FB923C]'
                  : 'bg-[#F5FAF5] dark:bg-[#0D1C13] border-[#14532D]/12 dark:border-[#1E3A2A] text-[#33463A] dark:text-[#CBE0D2] hover:border-[#059669]/40'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
              <span>{saved ? 'Bookmarked' : 'Bookmark'}</span>
            </button>

            <button
              type="button"
              onClick={handleShareCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/12 dark:border-[#1E3A2A] text-[#33463A] dark:text-[#CBE0D2] hover:border-[#059669]/40 transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#059669]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 1. Tutorial Title */}
        <div className="flex items-start gap-4 mb-5">
          <div className="hidden sm:flex w-13 h-13 rounded-2xl bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#059669] dark:text-[#34D399] items-center justify-center shrink-0 mt-1">
            <CategoryIcon name={tutorial.icon} className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white leading-tight headline-balance mb-3">
              {tutorial.title}
            </h1>
            <p className="text-base leading-relaxed text-[#425549] dark:text-[#A8BDB0] max-w-3xl">
              {tutorial.shortDescription}
            </p>
          </div>
        </div>

        {/* Author, Tool Name & Dates */}
        <div className="pt-5 border-t border-[#14532D]/10 dark:border-[#1E3A2A] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#52665A] dark:text-[#96AE9F]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              Author:{' '}
              <strong className="font-semibold text-[#0F1F15] dark:text-white">
                {tutorial.author}
              </strong>
            </span>
            <span>
              Target Tool:{' '}
              <strong className="font-semibold text-[#0F1F15] dark:text-white">
                {tutorial.toolName}
              </strong>
            </span>
            {tutorial.publishedDate && <span>Published: {tutorial.publishedDate}</span>}
            {tutorial.updatedDate && <span>Updated: {tutorial.updatedDate}</span>}
          </div>

          {/* 15. Visit Actual Solar Tool Button — ONLY rendered when an author-supplied URL exists */}
          {tutorial.actualToolUrl && (
            <a
              href={tutorial.actualToolUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>{tutorial.actualToolLabel ?? `Visit ${tutorial.toolName}`}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </header>

      {/* Main Content + Optional Sidebar Table of Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <article className="lg:col-span-8 space-y-10 min-w-0">
          {/* Author-supplied Cover Screenshot */}
          {tutorial.coverImage && (
            <figure className="rounded-2xl overflow-hidden border border-[#14532D]/10 dark:border-[#1E3A2A] bg-white dark:bg-[#112218]">
              <button
                type="button"
                onClick={() => setLightboxImage(tutorial.coverImage!)}
                className="block w-full text-left cursor-zoom-in"
              >
                <ResilientImage
                  src={tutorial.coverImage.src}
                  alt={tutorial.coverImage.alt}
                  className="w-full h-auto object-cover"
                />
              </button>
              {tutorial.coverImage.caption && (
                <figcaption className="px-5 py-3 text-xs text-[#52665A] dark:text-[#96AE9F] border-t border-[#14532D]/8 dark:border-[#1E3A2A]">
                  {tutorial.coverImage.caption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Honest Draft Notice when no authored sections have been provided yet */}
          {!hasAuthoredBody && (
            <section className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/12 dark:border-[#1E3A2A] p-7 sm:p-9 space-y-5">
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-[#FEF9C3] dark:bg-[#EAB308]/15 text-[#A16207] dark:text-[#FACC15] inline-flex items-center justify-center shrink-0">
                  <FileClock className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-[#0F1F15] dark:text-white">
                    Draft Entry — Tutorial Content In Preparation
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#425549] dark:text-[#A8BDB0]">
                    This tutorial page is currently saved as an unpublished draft. Detailed usage
                    instructions, input field explanations, example calculations, verified
                    screenshots, and the direct tool link for{' '}
                    <strong className="font-semibold text-[#0F1F15] dark:text-white">
                      {tutorial.toolName}
                    </strong>{' '}
                    will be published here once provided by {tutorial.author}.
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#14532D]/10 dark:border-[#1E3A2A]">
                <h3 className="font-display text-sm font-bold text-[#0F1F15] dark:text-white mb-3">
                  Planned Editorial Sections Supported by This Template
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#4B5E52] dark:text-[#A3B8AB]">
                  <span>• Introduction &amp; Tool Overview</span>
                  <span>• Purpose &amp; When to Use It</span>
                  <span>• Requirements Before Starting</span>
                  <span>• Step-by-Step Usage Instructions</span>
                  <span>• Input Field Explanations &amp; Units</span>
                  <span>• Verified Example Calculation</span>
                  <span>• Understanding Results &amp; Mistakes</span>
                  <span>• Tips, Screenshots, FAQs &amp; Tool Link</span>
                </div>
              </div>
            </section>
          )}

          {/* 2. Introduction */}
          {tutorial.introduction && tutorial.introduction.length > 0 && (
            <section
              id="introduction"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Introduction
              </h2>
              {tutorial.introduction.map((para, i) => (
                <p key={i} className="text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                  {para}
                </p>
              ))}
            </section>
          )}

          {/* 3. What Is This Tool? */}
          {tutorial.whatIsThisTool && tutorial.whatIsThisTool.length > 0 && (
            <section
              id="what-is-this-tool"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                What Is This Tool?
              </h2>
              {tutorial.whatIsThisTool.map((para, i) => (
                <p key={i} className="text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                  {para}
                </p>
              ))}
            </section>
          )}

          {/* 4. Purpose of the Tool */}
          {tutorial.purposeOfTool && tutorial.purposeOfTool.length > 0 && (
            <section
              id="purpose-of-tool"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Purpose of the Tool
              </h2>
              <ul className="space-y-2.5 text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                {tutorial.purposeOfTool.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 5. When Should You Use It? */}
          {tutorial.whenToUse && tutorial.whenToUse.length > 0 && (
            <section
              id="when-to-use"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                When Should You Use It?
              </h2>
              <ul className="space-y-2.5 text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2] list-disc pl-5">
                {tutorial.whenToUse.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 6. Requirements Before Starting */}
          {tutorial.requirements && tutorial.requirements.length > 0 && (
            <section
              id="requirements"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Requirements Before Starting
              </h2>
              <ul className="space-y-2.5 text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                {tutorial.requirements.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 7. Step-by-Step Usage Instructions */}
          {tutorial.steps && tutorial.steps.length > 0 && (
            <section
              id="step-by-step"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-6"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Step-by-Step Usage Instructions
              </h2>
              <ol className="space-y-6">
                {tutorial.steps.map((step) => (
                  <li
                    key={step.stepNumber}
                    className="pb-6 border-b last:border-b-0 last:pb-0 border-[#14532D]/8 dark:border-[#1E3A2A]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="w-8 h-8 rounded-lg bg-[#059669] text-white font-mono text-sm font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                        {step.stepNumber}
                      </span>
                      <div className="space-y-2.5 flex-1 min-w-0">
                        <h3 className="font-display text-lg font-bold text-[#0F1F15] dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-[15px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                          {step.description}
                        </p>
                        {step.note && (
                          <p className="text-sm text-[#4B5E52] dark:text-[#A3B8AB] bg-[#F5FAF5] dark:bg-[#0D1C13] rounded-xl px-4 py-3 border border-[#14532D]/10 dark:border-[#1E3A2A]">
                            <strong className="font-semibold text-[#14532D] dark:text-[#34D399]">
                              Note:{' '}
                            </strong>
                            {step.note}
                          </p>
                        )}
                        {step.screenshot && (
                          <figure className="mt-3 rounded-xl overflow-hidden border border-[#14532D]/10 dark:border-[#1E3A2A]">
                            <button
                              type="button"
                              onClick={() => setLightboxImage(step.screenshot!)}
                              className="block w-full cursor-zoom-in"
                            >
                              <ResilientImage
                                src={step.screenshot.src}
                                alt={step.screenshot.alt}
                                className="w-full h-auto"
                              />
                            </button>
                            {step.screenshot.caption && (
                              <figcaption className="px-4 py-2.5 text-xs text-[#52665A] dark:text-[#96AE9F]">
                                {step.screenshot.caption}
                              </figcaption>
                            )}
                          </figure>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* 8. Input Field Explanation */}
          {tutorial.inputFields && tutorial.inputFields.length > 0 && (
            <section
              id="input-fields"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Input Field Explanation
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#14532D]/15 dark:border-[#1E3A2A] text-xs font-semibold text-[#14532D] dark:text-[#34D399]">
                      <th className="py-3 pr-4">Field</th>
                      <th className="py-3 px-4">Unit</th>
                      <th className="py-3 px-4">Explanation</th>
                      <th className="py-3 pl-4">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#14532D]/8 dark:divide-[#1E3A2A] text-[#33463A] dark:text-[#CBE0D2]">
                    {tutorial.inputFields.map((field) => (
                      <tr key={field.fieldName}>
                        <td className="py-3.5 pr-4 font-semibold text-[#0F1F15] dark:text-white whitespace-nowrap">
                          {field.fieldName}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                          {field.unit ?? '—'}
                        </td>
                        <td className="py-3.5 px-4 leading-relaxed">{field.description}</td>
                        <td className="py-3.5 pl-4 font-mono text-xs tabular-nums whitespace-nowrap">
                          {field.exampleValue ?? '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Formulas (Optional) */}
          {tutorial.formulas && tutorial.formulas.length > 0 && (
            <section
              id="formulas"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Formulas Used
              </h2>
              <div className="space-y-4">
                {tutorial.formulas.map((formula, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/10 dark:border-[#1E3A2A] p-4 sm:p-5"
                  >
                    <p className="text-xs font-semibold text-[#059669] dark:text-[#34D399] mb-1.5">
                      {formula.label}
                    </p>
                    <p className="font-mono text-sm sm:text-base font-medium text-[#0F1F15] dark:text-white overflow-x-auto tabular-nums">
                      {formula.expression}
                    </p>
                    {formula.explanation && (
                      <p className="text-sm text-[#4B5E52] dark:text-[#A3B8AB] mt-2">
                        {formula.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Reference Tables (Optional) */}
          {tutorial.tables && tutorial.tables.length > 0 && (
            <section
              id="reference-tables"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-6"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Reference Tables
              </h2>
              {tutorial.tables.map((table, idx) => (
                <div key={idx} className="space-y-3">
                  {table.title && (
                    <h3 className="font-display text-lg font-bold text-[#0F1F15] dark:text-white">
                      {table.title}
                    </h3>
                  )}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#14532D]/15 dark:border-[#1E3A2A] text-xs font-semibold text-[#14532D] dark:text-[#34D399]">
                          {table.headers.map((header) => (
                            <th key={header} className="py-3 pr-4">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#14532D]/8 dark:divide-[#1E3A2A] text-[#33463A] dark:text-[#CBE0D2]">
                        {table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <td key={cellIdx} className="py-3 pr-4 tabular-nums">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {table.caption && (
                    <p className="text-xs text-[#52665A] dark:text-[#96AE9F]">{table.caption}</p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* 9. Example Calculation */}
          {tutorial.exampleCalculation && (
            <section
              id="example-calculation"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Example Calculation
              </h2>
              {tutorial.exampleCalculation.summary && (
                <p className="text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                  {tutorial.exampleCalculation.summary}
                </p>
              )}
              {tutorial.exampleCalculation.inputs?.length && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tutorial.exampleCalculation.inputs.map((entry) => (
                    <div
                      key={entry.label}
                      className="rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/10 dark:border-[#1E3A2A] px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <span className="text-sm text-[#4B5E52] dark:text-[#A3B8AB]">
                        {entry.label}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#0F1F15] dark:text-white tabular-nums">
                        {entry.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {tutorial.exampleCalculation.calculationSteps?.length && (
                <ol className="space-y-2 list-decimal pl-5 text-[15px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                  {tutorial.exampleCalculation.calculationSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              )}
              {tutorial.exampleCalculation.outputSummary && (
                <div className="rounded-xl bg-[#ECFDF5] dark:bg-[#059669]/15 border border-[#059669]/25 p-4 text-sm font-medium text-[#14532D] dark:text-[#ECF5EF]">
                  {tutorial.exampleCalculation.outputSummary}
                </div>
              )}
            </section>
          )}

          {/* 10. Understanding the Result */}
          {tutorial.understandingResult && tutorial.understandingResult.length > 0 && (
            <section
              id="understanding-result"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Understanding the Result
              </h2>
              {tutorial.understandingResult.map((para, i) => (
                <p key={i} className="text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                  {para}
                </p>
              ))}
            </section>
          )}

          {/* Additional Custom Main Content Sections */}
          {tutorial.mainContent &&
            tutorial.mainContent.map((section, idx) => (
              <section
                key={section.heading}
                id={`section-${idx + 1}`}
                className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]"
                  >
                    {para}
                  </p>
                ))}
              </section>
            ))}

          {/* 11. Common Mistakes */}
          {tutorial.commonMistakes && tutorial.commonMistakes.length > 0 && (
            <section
              id="common-mistakes"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Common Mistakes
              </h2>
              <ul className="space-y-3 text-[15px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                {tutorial.commonMistakes.map((mistake, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
                    <span>{mistake}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 12. Tips for Better Results */}
          {tutorial.tipsForBetterResults && tutorial.tipsForBetterResults.length > 0 && (
            <section
              id="tips-better-results"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Tips for Better Results
              </h2>
              <ul className="space-y-3 text-[15px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
                {tutorial.tipsForBetterResults.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-[#EAB308] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Author Screenshots Gallery */}
          {tutorial.screenshots && tutorial.screenshots.length > 0 && (
            <section
              id="screenshots"
              className="scroll-mt-24 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Tool Screenshots
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tutorial.screenshots.map((shot, idx) => (
                  <figure
                    key={idx}
                    className="rounded-xl overflow-hidden border border-[#14532D]/10 dark:border-[#1E3A2A]"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxImage(shot)}
                      className="block w-full cursor-zoom-in"
                    >
                      <ResilientImage src={shot.src} alt={shot.alt} className="w-full h-auto" />
                    </button>
                    {shot.caption && (
                      <figcaption className="px-3.5 py-2 text-xs text-[#52665A] dark:text-[#96AE9F]">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* 13. Tutorial FAQs */}
          {tutorial.faqs && tutorial.faqs.length > 0 && (
            <section id="tutorial-faqs" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0F1F15] dark:text-white">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={tutorial.faqs} />
            </section>
          )}

          {/* 15. Bottom Actual Solar Tool CTA (ONLY when verified URL exists) */}
          {tutorial.actualToolUrl && (
            <section className="rounded-2xl bg-gradient-to-br from-[#14532D] to-[#059669] p-7 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-xs font-semibold text-[#FACC15] mb-1">Ready to Apply This Guide?</p>
                <h2 className="font-display text-xl font-bold mb-1">
                  Open {tutorial.toolName}
                </h2>
                <p className="text-sm text-white/85">
                  Launch the actual solar tool in a new tab using the link provided for this guide.
                </p>
              </div>
              <a
                href={tutorial.actualToolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-[#14532D] hover:bg-[#F5FAF5] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <span>{tutorial.actualToolLabel ?? 'Visit Actual Solar Tool'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </section>
          )}
        </article>

        {/* Right Sidebar: On-This-Page TOC & Quick Navigation */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {activeSections.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6">
              <h2 className="font-display text-sm font-bold text-[#0F1F15] dark:text-white mb-4">
                On This Page
              </h2>
              <ul className="space-y-2.5 text-sm">
                {activeSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[#4B5E52] dark:text-[#A3B8AB] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors block"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0F1F15] dark:text-white">
              Guide Details
            </h2>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-[#52665A] dark:text-[#8BA394]">Status</dt>
                <dd className="font-semibold text-[#0F1F15] dark:text-white">
                  {isDraft ? 'Draft (Unpublished)' : 'Published'}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#52665A] dark:text-[#8BA394]">Level</dt>
                <dd className="font-semibold text-[#0F1F15] dark:text-white">{tutorial.level}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#52665A] dark:text-[#8BA394]">Author</dt>
                <dd className="font-semibold text-[#0F1F15] dark:text-white">{tutorial.author}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#52665A] dark:text-[#8BA394]">Network</dt>
                <dd className="font-semibold text-[#059669] dark:text-[#34D399]">
                  {SITE_CONFIG.parentBrand}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#14532D]/10 dark:border-[#1E3A2A]">
              <Link
                to="/tutorials"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Tutorials</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* 14. Related Tutorials */}
      {relatedTutorials.length > 0 && (
        <section
          id="related-tutorials"
          className="scroll-mt-24 mt-16 pt-12 border-t border-[#14532D]/10 dark:border-[#1E3A2A]"
        >
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0F1F15] dark:text-white mb-1">
                Related Tutorials
              </h2>
              <p className="text-sm text-[#4B5E52] dark:text-[#A3B8AB]">
                Continue exploring other solar tool guide entries on {SITE_CONFIG.name}.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTutorials.map((related) => (
              <TutorialCard key={related.slug} tutorial={related} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal for Author-Supplied Screenshots */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1710]/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white dark:bg-[#112218] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#0B1710]/70 text-white inline-flex items-center justify-center hover:bg-[#0B1710] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <ResilientImage
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full max-h-[82vh] object-contain bg-[#0B1710]"
            />
            {lightboxImage.caption && (
              <p className="px-5 py-3 text-sm text-[#425549] dark:text-[#A8BDB0]">
                {lightboxImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
