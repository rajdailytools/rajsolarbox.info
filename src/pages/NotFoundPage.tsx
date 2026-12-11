import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found (404) | RajSolarBox.info',
    description: 'The requested page could not be found on RajSolarBox.info.',
    canonicalPath: '/404',
    noIndex: true,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#059669] dark:text-[#34D399] mb-6">
        <Compass className="w-7 h-7" aria-hidden="true" />
      </div>

      <p className="font-mono text-sm font-semibold text-[#F97316] mb-2 tabular-nums">Error 404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-4 headline-balance">
        Page Not Found
      </h1>
      <p className="text-base leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB] max-w-lg mx-auto mb-8">
        The tutorial or topic URL you entered does not exist or may have moved. You can return to
        the homepage or browse all available solar guide topics.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3.5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Back to Homepage</span>
        </Link>
        <Link
          to="/tutorials"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-[#112218] border border-[#14532D]/15 dark:border-[#1E3A2A] hover:border-[#059669] text-[#0F1F15] dark:text-white text-sm font-semibold transition-colors"
        >
          <span>Explore Tutorials</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
