import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, ExternalLink, ShieldCheck } from 'lucide-react';
import { NETWORK_WEBSITES, SITE_CONFIG } from '../content/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';

export function AboutPage() {
  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About ${SITE_CONFIG.name}`,
      url: `${SITE_CONFIG.domain}/about`,
      mainEntity: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
        founder: {
          '@type': 'Person',
          name: SITE_CONFIG.founder,
        },
      },
    }),
    [],
  );

  usePageSeo({
    title: 'About Us | RajSolarBox.info',
    description:
      'Learn about RajSolarBox.info, founded by Raj Singh Sengar under the RajToolBox Network to provide practical solar tool tutorials and solar energy education.',
    canonicalPath: '/about',
    structuredData,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      <header className="mb-10">
        <p className="text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-[#34D399] mb-2">
          {SITE_CONFIG.parentBrand}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-4 headline-balance">
          About {SITE_CONFIG.name}
        </h1>
        <p className="text-lg leading-relaxed text-[#425549] dark:text-[#A8BDB0] max-w-3xl">
          "{SITE_CONFIG.tagline}" — {SITE_CONFIG.name} is an independent solar education and
          tutorial platform created to help readers understand solar calculators and core solar
          energy concepts with clarity.
        </p>
      </header>

      <div className="rounded-3xl overflow-hidden border border-[#14532D]/12 dark:border-[#1E3A2A] mb-10 aspect-[16/7]">
        <ResilientImage
          src={SITE_CONFIG.learningImage}
          alt="Residential solar panels installed on a sunlit roof surrounded by trees"
          fallbackTitle="RajSolarBox.info Educational Mission"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="space-y-8">
        <section className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-7 sm:p-9 space-y-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#0F1F15] dark:text-white">
              Our Educational Focus
            </h2>
          </div>
          <p className="text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
            Many homeowners, students, and solar buyers encounter sizing calculators without clear
            guidance on what each input field represents or how to interpret the resulting figures.{' '}
            {SITE_CONFIG.name} bridges that gap through structured, plain-language tutorials,
            explanations of calculator inputs and outputs, and solar learning guides.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]">
            To keep learning distraction-free, {SITE_CONFIG.name} focuses exclusively on tutorials
            and educational reading. Working solar calculators remain hosted on our dedicated
            companion website,{' '}
            <a
              href={SITE_CONFIG.companionToolsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#059669] dark:text-[#34D399] underline underline-offset-4"
            >
              RajSolarBox.online
            </a>
            .
          </p>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-7 sm:p-9 space-y-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#EAB308]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#0F1F15] dark:text-white">
              Ownership &amp; Editorial Responsibility
            </h2>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/10 dark:border-[#1E3A2A] p-4">
              <dt className="text-xs font-semibold text-[#52665A] dark:text-[#8BA394] mb-1">
                Owner &amp; Founder
              </dt>
              <dd className="font-display text-base font-bold text-[#0F1F15] dark:text-white">
                {SITE_CONFIG.founder}
              </dd>
            </div>
            <div className="rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/10 dark:border-[#1E3A2A] p-4">
              <dt className="text-xs font-semibold text-[#52665A] dark:text-[#8BA394] mb-1">
                Parent Brand
              </dt>
              <dd className="font-display text-base font-bold text-[#059669] dark:text-[#34D399]">
                {SITE_CONFIG.parentBrand}
              </dd>
            </div>
          </dl>
          <p className="text-[15px] leading-relaxed text-[#425549] dark:text-[#A8BDB0] pt-1">
            Tutorials published on {SITE_CONFIG.name} are prepared and reviewed personally before
            leaving draft status. We avoid auto-generated filler articles and publish instructions
            only when verified explanations and screenshots are ready.
          </p>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-7 sm:p-9 space-y-5">
          <div className="flex items-center gap-3">
            <Compass className="w-5 h-5 text-[#059669] dark:text-[#34D399]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#0F1F15] dark:text-white">
              Part of the {SITE_CONFIG.parentBrand}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {NETWORK_WEBSITES.map((site) => (
              <div
                key={site.domain}
                className="rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/10 dark:border-[#1E3A2A] p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F1F15] dark:text-white">
                    {site.name}
                  </h3>
                  <p className="text-xs font-medium text-[#059669] dark:text-[#34D399] mb-2">
                    {site.role}
                  </p>
                  <p className="text-xs leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB]">
                    {site.description}
                  </p>
                </div>
                {!site.isCurrent && (
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline"
                  >
                    <span>Visit {site.domain}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/tutorials"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors"
            >
              <span>Explore Tutorials</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#F5FAF5] dark:bg-[#162C1F] text-[#14532D] dark:text-[#ECF5EF] text-sm font-semibold hover:bg-[#ECFDF5] transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
