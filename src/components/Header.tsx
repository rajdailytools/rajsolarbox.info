import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { MAIN_NAVIGATION } from '../content/siteConfig';
import { useAppPreferences } from '../context/AppPreferencesContext';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';

export function Header() {
  const { theme, toggleTheme } = useAppPreferences();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#0B1710]/95 backdrop-blur-md border-b border-[#14532D]/10 dark:border-[#1E3A2A]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Logo */}
          <Link
            to="/"
            aria-label="RajSolarBox.info Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-lg"
          >
            <BrandLogo />
          </Link>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 text-[13.5px] font-medium"
          >
            {MAIN_NAVIGATION.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#059669] dark:text-[#34D399] border-[#059669] dark:border-[#34D399] font-semibold'
                      : 'text-[#33463A] dark:text-[#C5D8CC] border-transparent hover:text-[#059669] dark:hover:text-[#34D399]'
                  }`
                }
              >
                {item.shortLabel ?? item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Signature RajToolBox Rounded-Square Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tutorials"
              title="Search tutorials (Ctrl+K)"
              className="w-10 h-10 rounded-xl border border-[#14532D]/12 dark:border-[#1E3A2A] bg-white dark:bg-[#112218] text-[#059669] dark:text-[#34D399] hover:border-[#059669]/40 hover:bg-[#F5FAF5] dark:hover:bg-[#172E20] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-[#14532D]/12 dark:border-[#1E3A2A] bg-white dark:bg-[#112218] text-[#059669] dark:text-[#EAB308] hover:border-[#059669]/40 hover:bg-[#F5FAF5] dark:hover:bg-[#172E20] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" />
              ) : (
                <Moon className="w-[18px] h-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden w-10 h-10 rounded-xl border border-[#14532D]/12 dark:border-[#1E3A2A] bg-white dark:bg-[#112218] text-[#0F1F15] dark:text-white hover:border-[#059669]/40 hover:bg-[#F5FAF5] dark:hover:bg-[#172E20] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white dark:bg-[#0E1E15] border-b border-[#14532D]/12 dark:border-[#1E3A2A] shadow-lg">
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
            >
              {MAIN_NAVIGATION.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#ECFDF5] dark:bg-[#059669]/20 text-[#14532D] dark:text-[#34D399] font-semibold'
                        : 'text-[#2D4034] dark:text-[#C5D8CC] hover:bg-[#F5FAF5] dark:hover:bg-[#162B1F]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
