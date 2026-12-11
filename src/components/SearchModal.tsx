import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { TUTORIAL_CATEGORIES } from '../content/categories';
import { getCategoryShortName, searchTutorials } from '../utils/tutorials';
import { CategoryIcon } from './CategoryIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchingTutorials = searchTutorials(query);
  const matchingCategories = query.trim()
    ? TUTORIAL_CATEGORIES.filter((cat) => {
        const q = query.trim().toLowerCase();
        return (
          cat.name.toLowerCase().includes(q) ||
          cat.description.toLowerCase().includes(q)
        );
      }).slice(0, 6)
    : TUTORIAL_CATEGORIES.slice(0, 6);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    onClose();
    navigate(trimmed ? `/tutorials?q=${encodeURIComponent(trimmed)}` : '/tutorials');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1710]/55 backdrop-blur-xs px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search solar tutorials"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/15 dark:border-[#1E3A2A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 py-4 border-b border-[#14532D]/10 dark:border-[#1E3A2A]"
        >
          <Search className="w-5 h-5 text-[#059669] dark:text-[#34D399] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by tool name, keyword, or solar category..."
            aria-label="Search tutorials"
            className="w-full bg-transparent text-[15px] text-[#0F1F15] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-[#7E9687] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="text-xs font-medium text-[#64748B] hover:text-[#0F1F15] dark:hover:text-white px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#4B5E52] dark:text-[#A3B8AB] hover:bg-[#F5FAF5] dark:hover:bg-[#193022] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        {/* Live Search Results */}
        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-[#059669] dark:text-[#34D399]">
                {query.trim()
                  ? `Matching Tutorials (${matchingTutorials.length})`
                  : 'Available Tutorial Entries'}
              </p>
              <Link
                to={query.trim() ? `/tutorials?q=${encodeURIComponent(query.trim())}` : '/tutorials'}
                onClick={onClose}
                className="text-xs font-medium text-[#4B5E52] dark:text-[#A3B8AB] hover:text-[#059669] dark:hover:text-[#34D399] inline-flex items-center gap-1"
              >
                View all tutorials
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {matchingTutorials.length > 0 ? (
              <ul className="space-y-1.5">
                {matchingTutorials.map((tutorial) => (
                  <li key={tutorial.slug}>
                    <Link
                      to={`/tutorial/${tutorial.slug}`}
                      onClick={onClose}
                      className="flex items-center justify-between gap-4 rounded-xl px-3.5 py-3 hover:bg-[#F5FAF5] dark:hover:bg-[#172E20] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#059669] dark:text-[#34D399] inline-flex items-center justify-center shrink-0">
                          <CategoryIcon name={tutorial.icon} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0F1F15] dark:text-white group-hover:text-[#059669] dark:group-hover:text-[#34D399] truncate">
                            {tutorial.title}
                          </p>
                          <p className="text-xs text-[#64748B] dark:text-[#8BA394] truncate">
                            {getCategoryShortName(tutorial.categorySlug)} ·{' '}
                            {tutorial.status === 'draft' ? 'Draft · Pending Content' : tutorial.level}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#059669] shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-xl border border-dashed border-[#14532D]/15 dark:border-[#1E3A2A] p-5 text-center">
                <p className="text-sm font-medium text-[#0F1F15] dark:text-white mb-1">
                  No tutorials matched "{query.trim()}"
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#8BA394]">
                  Try searching for "panel size", "system size", "battery backup", or "electricity generation".
                </p>
              </div>
            )}
          </div>

          {/* Matching Categories */}
          <div>
            <p className="text-xs font-semibold text-[#059669] dark:text-[#34D399] mb-3">
              {query.trim() ? 'Matching Topics' : 'Browse Topics'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {matchingCategories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-[#33463A] dark:text-[#CBE0D2] hover:bg-[#F5FAF5] dark:hover:bg-[#172E20] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                >
                  <CategoryIcon name={category.icon} className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0" />
                  <span className="truncate font-medium">{category.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
