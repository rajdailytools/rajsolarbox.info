import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, FileClock } from 'lucide-react';
import { CATEGORY_BY_SLUG, TUTORIAL_CATEGORIES } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';
import { TUTORIALS } from '../content/tutorials';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/CategoryIcon';
import { TutorialCard } from '../components/TutorialCard';
import { NotFoundPage } from './NotFoundPage';

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? CATEGORY_BY_SLUG[slug] : undefined;

  const categoryTutorials = useMemo(() => {
    if (!category) return [];
    return TUTORIALS.filter((t) => t.categorySlug === category.slug);
  }, [category]);

  const publishedCount = categoryTutorials.filter((t) => t.status === 'published').length;

  const structuredData = useMemo(() => {
    if (!category) return undefined;
    return {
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
        {
          '@type': 'ListItem',
          position: 3,
          name: category.name,
          item: `${SITE_CONFIG.domain}/category/${category.slug}`,
        },
      ],
    };
  }, [category]);

  usePageSeo({
    title: category
      ? `${category.name} — Solar Tutorials | RajSolarBox.info`
      : 'Category Not Found | RajSolarBox.info',
    description: category
      ? `${category.description} Browse educational solar guides and tutorials on RajSolarBox.info.`
      : 'The requested solar tutorial category could not be found.',
    canonicalPath: category ? `/category/${category.slug}` : '/categories',
    noIndex: !category || publishedCount === 0,
    structuredData,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  const relatedCategories = TUTORIAL_CATEGORIES.filter(
    (item) => item.slug !== category.slug && item.group === category.group,
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/categories' },
          { label: category.name },
        ]}
      />

      {/* Category Header */}
      <div className="rounded-3xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-7 sm:p-10 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#059669] dark:text-[#34D399] inline-flex items-center justify-center shrink-0">
            <CategoryIcon name={category.icon} className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#059669] dark:text-[#34D399] mb-1">
              {category.group}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-2">
              {category.name}
            </h1>
            <p className="text-[15px] leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB] max-w-2xl">
              {category.description}
            </p>
          </div>
        </div>
      </div>

      {/* Category Tutorials or Transparent Upcoming Notice */}
      {categoryTutorials.length > 0 ? (
        <section className="mb-14">
          <h2 className="font-display text-xl font-bold text-[#0F1F15] dark:text-white mb-5">
            Tutorials in {category.name} ({categoryTutorials.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categoryTutorials.map((tutorial) => (
              <TutorialCard key={tutorial.slug} tutorial={tutorial} />
            ))}
          </div>
        </section>
      ) : (
        <section className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-8 sm:p-10 mb-14">
          <div className="flex items-start gap-4 max-w-2xl">
            <span className="w-11 h-11 rounded-xl bg-[#FEF9C3] dark:bg-[#EAB308]/15 text-[#A16207] dark:text-[#FACC15] inline-flex items-center justify-center shrink-0 mt-0.5">
              <FileClock className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F1F15] dark:text-white mb-2">
                Guides for {category.name} Are Planned
              </h2>
              <p className="text-sm leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB] mb-5">
                No tutorials have been published in this category yet. {SITE_CONFIG.name} adds
                verified educational guides personally authored by {SITE_CONFIG.founder} rather than
                placeholder articles.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/tutorials"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors"
                >
                  <span>Browse Available Drafts</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#F5FAF5] dark:bg-[#162C1F] text-[#14532D] dark:text-[#ECF5EF] text-sm font-semibold hover:bg-[#ECFDF5] transition-colors"
                >
                  <span>All 14 Categories</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related Topics in Same Group */}
      {relatedCategories.length > 0 && (
        <section>
          <h2 className="font-display text-lg font-bold text-[#0F1F15] dark:text-white mb-4">
            Related Solar Topics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCategories.map((item) => (
              <Link
                key={item.slug}
                to={`/category/${item.slug}`}
                className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] hover:border-[#059669]/40 p-5 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <CategoryIcon
                    name={item.icon}
                    className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0"
                  />
                  <h3 className="font-display text-sm font-bold text-[#0F1F15] dark:text-white">
                    {item.name}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#52665A] dark:text-[#96AE9F] line-clamp-2">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
