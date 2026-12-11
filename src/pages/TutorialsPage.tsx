import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bookmark, RotateCcw, Search } from 'lucide-react';
import { TUTORIAL_CATEGORIES } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';
import { TUTORIALS } from '../content/tutorials';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { searchTutorials } from '../utils/tutorials';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { TutorialCard } from '../components/TutorialCard';
import type { TutorialLevel } from '../types/content';

const PAGE_SIZE = 6;

export function TutorialsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { bookmarks } = useAppPreferences();

  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? 'all';

  const [query, setQuery] = useState(initialQuery);
  const [categorySlug, setCategorySlug] = useState(initialCategory);
  const [level, setLevel] = useState<'all' | TutorialLevel>('all');
  const [onlySaved, setOnlySaved] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const structuredData = useMemo(
    () => ({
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
      ],
    }),
    [],
  );

  usePageSeo({
    title: 'All Solar Tool Tutorials & Guides | RajSolarBox.info',
    description:
      'Search and filter step-by-step solar calculator tutorials and educational guides by tool name, keyword, or solar topic on RajSolarBox.info.',
    canonicalPath: '/tutorials',
    structuredData,
  });

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value.trim());
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (value: string) => {
    setCategorySlug(value);
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    if (value !== 'all') {
      next.set('category', value);
    } else {
      next.delete('category');
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setCategorySlug('all');
    setLevel('all');
    setOnlySaved(false);
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  const results = useMemo(() => {
    const base = searchTutorials(query, {
      categorySlug,
      level,
    });
    return onlySaved ? base.filter((t) => bookmarks.includes(t.slug)) : base;
  }, [query, categorySlug, level, onlySaved, bookmarks]);

  const paginatedResults = results.slice(0, visibleCount);
  const hasMore = results.length > visibleCount;
  const hasActiveFilters =
    query.trim() !== '' || categorySlug !== 'all' || level !== 'all' || onlySaved;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tutorials' }]} />

      {/* Page Heading */}
      <div className="max-w-3xl mb-9">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-3 headline-balance">
          All Solar Tool Tutorials
        </h1>
        <p className="text-base leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB]">
          Search tutorials by solar calculator name, keyword, or topic. This library currently
          includes {TUTORIALS.length} initial draft-ready guide entries prepared for publication by{' '}
          {SITE_CONFIG.founder}.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-4 sm:p-5 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {/* Live Search Input */}
          <div className="md:col-span-6 relative">
            <Search
              className="w-4 h-4 text-[#059669] dark:text-[#34D399] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search by tool name, keyword, or topic..."
              aria-label="Search tutorials by keyword or tool name"
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/12 dark:border-[#1E3A2A] text-sm text-[#0F1F15] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
            />
          </div>

          {/* Category Select */}
          <div className="md:col-span-4">
            <select
              value={categorySlug}
              onChange={(e) => handleCategoryChange(e.target.value)}
              aria-label="Filter tutorials by category"
              className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/12 dark:border-[#1E3A2A] text-sm text-[#0F1F15] dark:text-white focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
            >
              <option value="all">All Categories ({TUTORIAL_CATEGORIES.length})</option>
              {TUTORIAL_CATEGORIES.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Level Select */}
          <div className="md:col-span-2">
            <select
              value={level}
              onChange={(e) => {
                setLevel(e.target.value as 'all' | TutorialLevel);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter tutorials by level"
              className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/12 dark:border-[#1E3A2A] text-sm text-[#0F1F15] dark:text-white focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Secondary Filter Controls & Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#14532D]/8 dark:border-[#1E3A2A]">
          <p className="text-xs sm:text-sm text-[#52665A] dark:text-[#96AE9F] tabular-nums">
            Showing <span className="font-semibold text-[#0F1F15] dark:text-white">{paginatedResults.length}</span> of{' '}
            <span className="font-semibold text-[#0F1F15] dark:text-white">{results.length}</span>{' '}
            {results.length === 1 ? 'tutorial' : 'tutorials'}
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setOnlySaved((prev) => !prev);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-pressed={onlySaved}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                onlySaved
                  ? 'bg-[#F97316]/12 border-[#F97316]/40 text-[#C2410C] dark:text-[#FB923C]'
                  : 'bg-transparent border-[#14532D]/12 dark:border-[#1E3A2A] text-[#425549] dark:text-[#A8BDB0] hover:border-[#059669]/40'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={onlySaved ? 'currentColor' : 'none'} />
              <span>Bookmarked ({bookmarks.length})</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:bg-[#ECFDF5] dark:hover:bg-[#172E20] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {paginatedResults.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paginatedResults.map((tutorial) => (
              <TutorialCard key={tutorial.slug} tutorial={tutorial} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-6 py-3 rounded-xl bg-white dark:bg-[#112218] border border-[#14532D]/15 dark:border-[#1E3A2A] hover:border-[#059669] text-sm font-semibold text-[#0F1F15] dark:text-white transition-colors cursor-pointer"
              >
                Load More Tutorials ({results.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-10 text-center">
          <h2 className="font-display text-lg font-bold text-[#0F1F15] dark:text-white mb-2">
            No matching tutorials found
          </h2>
          <p className="text-sm text-[#52665A] dark:text-[#96AE9F] max-w-md mx-auto mb-6">
            Try clearing your filters or searching for "panel size", "system size", "battery
            backup", or "electricity generation".
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Show All Tutorials
            </button>
            <Link
              to="/categories"
              className="px-5 py-2.5 rounded-xl bg-[#F5FAF5] dark:bg-[#162C1F] text-[#14532D] dark:text-[#ECF5EF] text-sm font-semibold hover:bg-[#ECFDF5] transition-colors"
            >
              Browse All Categories
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
