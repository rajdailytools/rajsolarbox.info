import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Layers,
  Search,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { TUTORIAL_CATEGORIES } from '../content/categories';
import { HOMEPAGE_FAQS } from '../content/faqs';
import { LEARNING_RESOURCES, NETWORK_WEBSITES, SITE_CONFIG } from '../content/siteConfig';
import { TUTORIALS } from '../content/tutorials';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  getCategoryShortName,
  getTutorialCountByCategory,
  searchTutorials,
} from '../utils/tutorials';
import { CategoryIcon } from '../components/CategoryIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import { TutorialCard } from '../components/TutorialCard';
import type { TutorialCategory } from '../types/content';

type GuideTab = 'featured' | 'popular' | 'latest' | 'beginner' | 'saved';
type CategoryGroupFilter = 'All' | TutorialCategory['group'];

export function HomePage() {
  const navigate = useNavigate();
  const { bookmarks } = useAppPreferences();

  const [heroQuery, setHeroQuery] = useState('');
  const [heroDropdownOpen, setHeroDropdownOpen] = useState(false);
  const [activeGuideTab, setActiveGuideTab] = useState<GuideTab>('featured');
  const [categoryGroup, setCategoryGroup] = useState<CategoryGroupFilter>('All');

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.name,
        url: `${SITE_CONFIG.domain}/`,
        description: SITE_CONFIG.description,
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.parentBrand,
          founder: {
            '@type': 'Person',
            name: SITE_CONFIG.founder,
          },
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.domain}/tutorials?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
    [],
  );

  usePageSeo({
    title: 'RajSolarBox.info — Learn Solar Tools. Understand Solar Energy.',
    description:
      'Learn how to use solar calculators and tools with simple, practical, step-by-step tutorials and educational solar guides under the RajToolBox Network.',
    canonicalPath: '/',
    ogType: 'website',
    structuredData,
  });

  const liveResults = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return searchTutorials(heroQuery).slice(0, 5);
  }, [heroQuery]);

  const displayedTutorials = useMemo(() => {
    switch (activeGuideTab) {
      case 'popular':
        return TUTORIALS.filter((t) => t.popular);
      case 'latest':
        return [...TUTORIALS].reverse();
      case 'beginner':
        return TUTORIALS.filter((t) => t.beginnerFriendly || t.level === 'Beginner');
      case 'saved':
        return TUTORIALS.filter((t) => bookmarks.includes(t.slug));
      case 'featured':
      default:
        return TUTORIALS.filter((t) => t.featured);
    }
  }, [activeGuideTab, bookmarks]);

  const filteredCategories = useMemo(() => {
    if (categoryGroup === 'All') return TUTORIAL_CATEGORIES;
    return TUTORIAL_CATEGORIES.filter((cat) => cat.group === categoryGroup);
  }, [categoryGroup]);

  const handleHeroSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = heroQuery.trim();
    setHeroDropdownOpen(false);
    navigate(trimmed ? `/tutorials?q=${encodeURIComponent(trimmed)}` : '/tutorials');
  };

  return (
    <div>
      {/* 1. HERO SECTION — Preserves RajToolBox Master Centered Hero + Solar Landscape Visual */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#ECF8F0] via-[#F5FAF5] to-[#F5FAF5] dark:from-[#0F2418] dark:via-[#0B1710] dark:to-[#0B1710] pt-12 sm:pt-16 pb-16 sm:pb-20 border-b border-[#14532D]/8 dark:border-[#1E3A2A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Quiet Eyebrow */}
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-[#059669] dark:text-[#34D399] mb-4">
            {SITE_CONFIG.heroEyebrow}
          </p>

          {/* Two-Line Signature Headline (Dark Top + Solar Gradient Second Line) */}
          <h1 className="font-display font-extrabold tracking-tight text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.1] text-[#0F1F15] dark:text-white headline-balance mb-5">
            {SITE_CONFIG.heroHeadlinePrimary}.
            <br />
            <span className="solar-gradient-text">{SITE_CONFIG.heroHeadlineGradient}.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg leading-relaxed text-[#425549] dark:text-[#A8BDB0] max-w-2xl mx-auto mb-8">
            {SITE_CONFIG.description}
          </p>

          {/* Signature RajToolBox Pill Search Bar with Live Dropdown */}
          <div className="relative max-w-xl mx-auto mb-7 text-left">
            <form
              onSubmit={handleHeroSearchSubmit}
              className="flex items-center bg-white dark:bg-[#112218] rounded-full border border-[#14532D]/15 dark:border-[#1E3A2A] shadow-[0_6px_24px_rgba(20,83,45,0.08)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.35)] p-1.5 pl-5 focus-within:border-[#059669] focus-within:ring-2 focus-within:ring-[#059669]/20 transition-all"
            >
              <Search
                className="w-5 h-5 text-[#059669] dark:text-[#34D399] shrink-0 mr-3"
                aria-hidden="true"
              />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => {
                  setHeroQuery(e.target.value);
                  setHeroDropdownOpen(true);
                }}
                onFocus={() => setHeroDropdownOpen(true)}
                onBlur={() => window.setTimeout(() => setHeroDropdownOpen(false), 180)}
                placeholder="Search solar tutorials, tools, or topics..."
                aria-label="Search solar tutorials"
                className="w-full bg-transparent text-[15px] text-[#0F1F15] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-[#7E9687] focus:outline-none pr-3"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
              >
                Search
              </button>
            </form>

            {/* Live Search Suggestions Dropdown */}
            {heroDropdownOpen && heroQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/15 dark:border-[#1E3A2A] shadow-xl overflow-hidden z-30">
                {liveResults.length > 0 ? (
                  <ul className="divide-y divide-[#14532D]/8 dark:divide-[#1E3A2A]">
                    {liveResults.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={`/tutorial/${item.slug}`}
                          className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F5FAF5] dark:hover:bg-[#172E20] transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0F1F15] dark:text-white truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#64748B] dark:text-[#8BA394] truncate">
                              {getCategoryShortName(item.categorySlug)} ·{' '}
                              {item.status === 'draft' ? 'Draft · Pending Content' : item.level}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#059669] shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-4 text-sm text-[#52665A] dark:text-[#96AE9F]">
                    No tutorials matched "{heroQuery.trim()}". Press Search to explore all topics.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Primary & Secondary CTA Buttons (Matching RajToolBox Screenshot 1) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
            <Link
              to="/tutorials"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#059669] hover:bg-[#14532D] text-white font-semibold text-[15px] shadow-[0_8px_20px_rgba(5,150,105,0.28)] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
            >
              <span>Explore Tutorials</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#tutorial-categories"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white dark:bg-[#112218] hover:bg-[#ECFDF5] dark:hover:bg-[#172E20] text-[#0F1F15] dark:text-white font-semibold text-[15px] border border-[#14532D]/15 dark:border-[#1E3A2A] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              <span>Browse Topics</span>
            </a>
          </div>

          {/* 4-Item Capability Strip (Mirrors RajToolBox Hero Divider + 2x2 / 4-col Strip) */}
          <div className="pt-8 border-t border-[#14532D]/10 dark:border-[#1E3A2A] grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-6 max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#2D4034] dark:text-[#CBE0D2]">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>Verified Guides</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#2D4034] dark:text-[#CBE0D2]">
              <Sun className="w-4 h-4 text-[#EAB308] shrink-0" aria-hidden="true" />
              <span>Beginner Friendly</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#2D4034] dark:text-[#CBE0D2]">
              <Layers className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{TUTORIAL_CATEGORIES.length} Solar Topics</span>
            </div>
            <div className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#2D4034] dark:text-[#CBE0D2]">
              <BookOpen className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>100% Free Learning</span>
            </div>
          </div>

          {/* Panoramic Solar Landscape Hero Visual */}
          <div className="relative rounded-3xl overflow-hidden border border-[#14532D]/12 dark:border-[#1E3A2A] shadow-[0_14px_40px_rgba(20,83,45,0.10)] bg-[#14532D] aspect-[16/8] sm:aspect-[21/9]">
            <ResilientImage
              src={SITE_CONFIG.heroImage}
              alt="Monocrystalline solar panels set across a sunlit emerald green meadow under a clear morning sky"
              fallbackTitle="Learn Solar Tools. Understand Solar Energy."
              priority
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1710]/80 via-[#0B1710]/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-left">
              <div>
                <p className="text-xs font-semibold text-[#FACC15] mb-1">
                  {SITE_CONFIG.name} · Educational Companion
                </p>
                <p className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
              <a
                href={SITE_CONFIG.companionToolsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/95 hover:text-[#FACC15] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Need live calculators? Visit RajSolarBox.online</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED, POPULAR, LATEST & BEGINNER-FRIENDLY TUTORIALS */}
      <section
        id="featured-tutorials"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-2">
              Featured &amp; Popular Solar Tool Guides
            </h2>
            <p className="text-[15px] text-[#4B5E52] dark:text-[#A3B8AB]">
              Explore our initial 4 structured tutorial entries. Detailed step-by-step usage guides
              and screenshots are being prepared by {SITE_CONFIG.founder}.
            </p>
          </div>

          {/* Interactive View Filter Tabs (Featured / Popular / Latest / Beginner / Saved) */}
          <div
            role="tablist"
            aria-label="Filter tutorial showcase"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] self-start lg:self-auto"
          >
            {(
              [
                { id: 'featured', label: 'Featured' },
                { id: 'popular', label: 'Popular Tool Guides' },
                { id: 'latest', label: 'Latest Tutorials' },
                { id: 'beginner', label: 'Beginner-Friendly' },
                { id: 'saved', label: `Saved (${bookmarks.length})` },
              ] as { id: GuideTab; label: string }[]
            ).map((tab) => {
              const active = activeGuideTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveGuideTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#059669] text-white shadow-xs'
                      : 'text-[#425549] dark:text-[#A8BDB0] hover:text-[#059669] dark:hover:text-[#34D399]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tutorial Cards Grid (RajToolBox Signature Card Architecture) */}
        {displayedTutorials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayedTutorials.map((tutorial) => (
              <TutorialCard key={tutorial.slug} tutorial={tutorial} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#14532D]/10 dark:border-[#1E3A2A] bg-white dark:bg-[#112218] p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0F1F15] dark:text-white mb-2">
              No saved tutorials yet
            </p>
            <p className="text-sm text-[#52665A] dark:text-[#96AE9F] max-w-md mx-auto mb-5">
              Click the bookmark icon on any solar tutorial card to save it in your browser for
              quick reading later.
            </p>
            <button
              type="button"
              onClick={() => setActiveGuideTab('featured')}
              className="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              View Featured Guides
            </button>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between flex-wrap gap-4 pt-5 border-t border-[#14532D]/8 dark:border-[#1E3A2A]">
          <p className="text-xs sm:text-sm text-[#52665A] dark:text-[#96AE9F]">
            Showing <span className="font-semibold tabular-nums text-[#0F1F15] dark:text-white">{displayedTutorials.length}</span> of{' '}
            <span className="font-semibold tabular-nums text-[#0F1F15] dark:text-white">{TUTORIALS.length}</span> initial draft entries.
          </p>
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308] transition-colors"
          >
            <span>Open Complete Tutorials Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 3. TUTORIAL CATEGORIES (All 14 Flexible Solar Topics) */}
      <section
        id="tutorial-categories"
        className="bg-white dark:bg-[#0E1D14] border-y border-[#14532D]/8 dark:border-[#1E3A2A] py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-2">
                Tutorial Categories
              </h2>
              <p className="text-[15px] text-[#4B5E52] dark:text-[#A3B8AB]">
                Organized across {TUTORIAL_CATEGORIES.length} structured solar education topics
                covering fundamentals, calculators, batteries, inverters, installation, and upkeep.
              </p>
            </div>

            {/* Category Group Filter */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F5FAF5] dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] self-start lg:self-auto">
              {(
                [
                  'All',
                  'Fundamentals',
                  'Calculators & Sizing',
                  'Components & Systems',
                  'Planning & Care',
                ] as CategoryGroupFilter[]
              ).map((group) => {
                const active = categoryGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setCategoryGroup(group)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#14532D] dark:bg-[#059669] text-white'
                        : 'text-[#425549] dark:text-[#A8BDB0] hover:text-[#059669] dark:hover:text-[#34D399]'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredCategories.map((category) => {
              const count = getTutorialCountByCategory(category.slug);
              return (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#14532D]/10 dark:border-[#1E3A2A] bg-[#F5FAF5]/60 dark:bg-[#112218] hover:bg-white dark:hover:bg-[#162C1F] hover:border-[#059669]/40 p-5 transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <span className="w-10 h-10 rounded-xl bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#059669] dark:text-[#34D399] inline-flex items-center justify-center shrink-0">
                        <CategoryIcon name={category.icon} className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-medium text-[#52665A] dark:text-[#8BA394] tabular-nums">
                        {count === 1 ? '1 draft' : count > 1 ? `${count} guides` : 'Topic Hub'}
                      </span>
                    </div>

                    <h3 className="font-display text-[16px] font-bold text-[#0F1F15] dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors mb-1.5">
                      {category.name}
                    </h3>

                    <p className="text-[13.5px] leading-relaxed text-[#52665A] dark:text-[#96AE9F] line-clamp-2">
                      {category.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
                    <span>Explore Topic</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308] transition-colors"
            >
              <span>View All {TUTORIAL_CATEGORIES.length} Solar Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SOLAR LEARNING RESOURCES & BEGINNER PATHWAYS */}
      <section
        id="learning-resources"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Visual */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-[#14532D]/12 dark:border-[#1E3A2A] min-h-[280px] lg:min-h-full">
            <ResilientImage
              src={SITE_CONFIG.learningImage}
              alt="Residential rooftop solar panels under bright daylight surrounded by green trees"
              fallbackTitle="Solar Learning Resources"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1710]/85 via-[#0B1710]/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white">
              <p className="text-xs font-semibold text-[#FACC15] mb-1.5">
                Structured Learning Path
              </p>
              <h2 className="font-display text-2xl font-extrabold leading-snug mb-2">
                Solar Learning Resources
              </h2>
              <p className="text-sm text-white/85 leading-relaxed">
                Designed so homeowners, learners, and solar enthusiasts can understand every number
                before running estimates on solar calculators.
              </p>
            </div>
          </div>

          {/* Right Numbered Pathways */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {LEARNING_RESOURCES.map((resource) => (
              <Link
                key={resource.number}
                to={resource.to}
                className="group rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] hover:border-[#059669]/40 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#F97316] tabular-nums">
                      {resource.number}.
                    </span>
                    <h3 className="font-display text-[17px] font-bold text-[#0F1F15] dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
                      {resource.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB] max-w-xl">
                    {resource.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] dark:text-[#34D399] whitespace-nowrap shrink-0">
                  <span>{resource.linkLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <section
        id="faq"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-2.5">
            Frequently Asked Questions
          </h2>
          <p className="text-[15px] text-[#4B5E52] dark:text-[#A3B8AB] max-w-xl mx-auto">
            Quick answers about how {SITE_CONFIG.name} works, our editorial standards, and our
            relationship with {SITE_CONFIG.parentBrand}.
          </p>
        </div>

        <FaqAccordion items={HOMEPAGE_FAQS} />
      </section>

      {/* 6. RELATED RAJTOOLBOX NETWORK WEBSITES */}
      <section
        id="rajtoolbox-network"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6"
      >
        <div className="rounded-3xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-7 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-[#34D399] mb-1.5">
                {SITE_CONFIG.parentBrand}
              </p>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white">
                Related RajToolBox Network Websites
              </h2>
            </div>
            <p className="text-sm text-[#52665A] dark:text-[#96AE9F]">
              Created and maintained by {SITE_CONFIG.founder}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {NETWORK_WEBSITES.map((site) => (
              <div
                key={site.domain}
                className="flex flex-col justify-between rounded-2xl border border-[#14532D]/10 dark:border-[#1E3A2A] bg-[#F5FAF5]/60 dark:bg-[#0D1C13] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
                      <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{site.role}</span>
                    </span>
                    {site.isCurrent && (
                      <span className="text-xs font-semibold text-[#B45309] dark:text-[#FACC15]">
                        Current Site
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F1F15] dark:text-white mb-2">
                    {site.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB]">
                    {site.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#14532D]/8 dark:border-[#1E3A2A]">
                  {site.isCurrent ? (
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308]"
                    >
                      <span>About RajSolarBox.info</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308]"
                    >
                      <span>Visit {site.domain}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
