import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TUTORIAL_CATEGORIES } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { getTutorialCountByCategory } from '../utils/tutorials';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/CategoryIcon';
import type { TutorialCategory } from '../types/content';

const GROUP_ORDER: TutorialCategory['group'][] = [
  'Fundamentals',
  'Calculators & Sizing',
  'Components & Systems',
  'Planning & Care',
];

export function CategoriesPage() {
  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Categories',
          item: `${SITE_CONFIG.domain}/categories`,
        },
      ],
    }),
    [],
  );

  usePageSeo({
    title: 'Solar Tutorial Categories | RajSolarBox.info',
    description:
      'Browse all 14 solar education categories covering solar basics, sizing calculators, batteries, inverters, charge controllers, installation, and maintenance.',
    canonicalPath: '/categories',
    structuredData,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />

      <div className="max-w-3xl mb-12">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-3 headline-balance">
          Solar Tutorial Categories
        </h1>
        <p className="text-base leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB]">
          Explore all {TUTORIAL_CATEGORIES.length} topic areas across {SITE_CONFIG.name}. New
          tutorials are organized into these structured hubs as they are authored and published.
        </p>
      </div>

      <div className="space-y-12">
        {GROUP_ORDER.map((group) => {
          const items = TUTORIAL_CATEGORIES.filter((cat) => cat.group === group);
          return (
            <section key={group}>
              <h2 className="font-display text-xl font-bold text-[#0F1F15] dark:text-white mb-5 pb-3 border-b border-[#14532D]/10 dark:border-[#1E3A2A]">
                {group}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((category) => {
                  const count = getTutorialCountByCategory(category.slug);
                  return (
                    <Link
                      key={category.slug}
                      to={`/category/${category.slug}`}
                      className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] hover:border-[#059669]/40 p-6 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="w-11 h-11 rounded-xl bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#059669] dark:text-[#34D399] inline-flex items-center justify-center shrink-0">
                            <CategoryIcon name={category.icon} className="w-5 h-5" />
                          </span>
                          <span className="text-xs font-medium text-[#52665A] dark:text-[#8BA394] tabular-nums">
                            {count === 0
                              ? 'Topic Ready'
                              : count === 1
                                ? '1 draft entry'
                                : `${count} entries`}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-[#0F1F15] dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors mb-2">
                          {category.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB]">
                          {category.description}
                        </p>
                      </div>

                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] dark:text-[#34D399]">
                        <span>View Category</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
