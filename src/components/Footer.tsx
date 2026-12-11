import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { TUTORIAL_CATEGORIES } from '../content/categories';
import { NETWORK_WEBSITES, SITE_CONFIG, TRUST_LINKS } from '../content/siteConfig';
import { TUTORIALS } from '../content/tutorials';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const featuredCategories = TUTORIAL_CATEGORIES.slice(0, 6);

  return (
    <footer className="bg-white dark:bg-[#0E1D14] border-t border-[#14532D]/10 dark:border-[#1E3A2A] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand Identity (Mirrors RajToolBox Footer Screenshot) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo />
            </Link>

            <p className="text-[15px] font-medium text-[#33463A] dark:text-[#CBE0D2]">
              "{SITE_CONFIG.tagline}"
            </p>

            <p className="text-sm leading-relaxed text-[#52665A] dark:text-[#96AE9F] max-w-sm">
              Educational tutorials and step-by-step usage guides helping visitors understand solar
              calculators and solar energy concepts under the {SITE_CONFIG.parentBrand}.
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <Link
                to="/contact"
                className="flex items-center gap-2.5 text-[#33463A] dark:text-[#CBE0D2] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0" />
                <span className="underline underline-offset-4">Contact Editorial Team</span>
              </Link>

              <div className="flex items-center gap-2.5 text-[#425549] dark:text-[#A3B8AB]">
                <ShieldCheck className="w-4 h-4 text-[#EAB308] shrink-0" />
                <span>Owner &amp; Founder: {SITE_CONFIG.founder}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-4">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {featuredCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/category/${category.slug}`}
                    className="text-[#425549] dark:text-[#A8BDB0] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308] transition-colors"
                >
                  <span>View All Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Solar Guides */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-4">
              Tutorial Guides
            </h2>
            <ul className="space-y-2.5 text-sm">
              {TUTORIALS.map((tutorial) => (
                <li key={tutorial.slug}>
                  <Link
                    to={`/tutorial/${tutorial.slug}`}
                    className="text-[#425549] dark:text-[#A8BDB0] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                  >
                    {tutorial.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tutorials"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#059669] dark:text-[#34D399] hover:text-[#14532D] dark:hover:text-[#EAB308] transition-colors"
                >
                  <span>Browse All Tutorials</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Network & Legal */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mb-4">
              Information
            </h2>
            <ul className="space-y-2.5 text-sm">
              {TRUST_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#425549] dark:text-[#A8BDB0] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-display text-xs font-bold tracking-wider uppercase text-[#059669] dark:text-[#34D399] mt-6 mb-3">
              Network
            </h3>
            <ul className="space-y-2 text-sm">
              {NETWORK_WEBSITES.filter((site) => !site.isCurrent).map((site) => (
                <li key={site.domain}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#425549] dark:text-[#A8BDB0] hover:text-[#059669] dark:hover:text-[#34D399] transition-colors"
                  >
                    <span>{site.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-[#14532D]/10 dark:border-[#1E3A2A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#8BA394]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · Part of {SITE_CONFIG.parentBrand}.
            Founded by {SITE_CONFIG.founder}.
          </p>
          <p>Educational guides &amp; tutorials only · Solar calculators are hosted on RajSolarBox.online.</p>
        </div>
      </div>
    </footer>
  );
}
