import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { TutorialEntry } from '../types/content';
import { getCategoryShortName } from '../utils/tutorials';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { CategoryIcon } from './CategoryIcon';

interface TutorialCardProps {
  tutorial: TutorialEntry;
}

export function TutorialCard({ tutorial }: TutorialCardProps) {
  const { isBookmarked, toggleBookmark } = useAppPreferences();
  const saved = isBookmarked(tutorial.slug);
  const categoryLabel = getCategoryShortName(tutorial.categorySlug);
  const isDraft = tutorial.status === 'draft';

  return (
    <article className="group flex flex-col justify-between bg-white dark:bg-[#112218] rounded-2xl border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 shadow-[0_2px_12px_rgba(20,83,45,0.04)] hover:shadow-[0_10px_28px_rgba(5,150,105,0.10)] hover:border-[#059669]/35 dark:hover:border-[#34D399]/35 transition-all duration-200">
      <div>
        {/* Top Row: Signature RajToolBox icon square + unboxed category text & bookmark action */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#059669] dark:text-[#34D399] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
            <CategoryIcon name={tutorial.icon} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Link
              to={`/category/${tutorial.categorySlug}`}
              className="text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308] transition-colors whitespace-nowrap"
            >
              {categoryLabel}
            </Link>
            <button
              type="button"
              onClick={() => toggleBookmark(tutorial.slug)}
              aria-label={saved ? `Remove ${tutorial.title} from bookmarks` : `Bookmark ${tutorial.title}`}
              aria-pressed={saved}
              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                saved
                  ? 'text-[#F97316] bg-[#F97316]/10'
                  : 'text-[#64748B] dark:text-[#94A89B] hover:text-[#059669] hover:bg-[#ECFDF5] dark:hover:bg-[#1A3325]'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Title & Summary */}
        <h3 className="font-display text-[19px] font-bold leading-snug text-[#0F1F15] dark:text-white mb-2.5 group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors">
          <Link to={`/tutorial/${tutorial.slug}`} className="focus-visible:outline-none focus-visible:underline">
            {tutorial.title}
          </Link>
        </h3>

        <p className="text-[14.5px] leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB] line-clamp-3">
          {tutorial.shortDescription}
        </p>
      </div>

      {/* Bottom Hairline Divider & Action Row (matching RajToolBox card footer) */}
      <div className="mt-6 pt-4 border-t border-[#14532D]/8 dark:border-[#1E3A2A] flex items-center justify-between gap-3">
        <Link
          to={`/tutorial/${tutorial.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308] transition-colors whitespace-nowrap"
        >
          <span>{isDraft ? 'Open Draft Guide' : 'Read Tutorial'}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>

        <span
          className={`text-xs font-medium whitespace-nowrap ${
            isDraft
              ? 'text-[#B45309] dark:text-[#FACC15]'
              : 'text-[#64748B] dark:text-[#8BA394]'
          }`}
        >
          {isDraft ? 'Draft · Pending' : `${tutorial.level} Guide`}
        </span>
      </div>
    </article>
  );
}
