import { SITE_CONFIG } from '../content/siteConfig';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const iconBoxClasses =
    size === 'sm' ? 'w-8 h-8 rounded-[9px]' : 'w-9 h-9 rounded-[11px]';
  const textClasses = size === 'sm' ? 'text-[17px]' : 'text-[19px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <span
        className={`${iconBoxClasses} inline-flex items-center justify-center bg-gradient-to-br from-[#059669] to-[#14532D] shadow-sm shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 28 28"
          className="w-[21px] h-[21px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Rising solar arc in Solar Gold */}
          <circle cx="14" cy="9.5" r="3.4" fill="#EAB308" />
          <path
            d="M14 3.5V4.8M19.5 6L18.5 7M8.5 6L9.5 7M21.2 10.5H19.9M8.1 10.5H6.8"
            stroke="#FDE047"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Clean solar panel grid in crisp white */}
          <rect
            x="4.5"
            y="14"
            width="19"
            height="9.5"
            rx="2"
            fill="#FFFFFF"
            fillOpacity="0.96"
          />
          <path
            d="M4.5 18.75H23.5M10.8 14V23.5M17.2 14V23.5"
            stroke="#14532D"
            strokeWidth="1.35"
          />
          {/* Sunrise orange subtle energy accent bar */}
          <rect x="11.5" y="12.5" width="5" height="1.6" rx="0.8" fill="#F97316" />
        </svg>
      </span>
      <span className={`${textClasses} font-display font-extrabold tracking-tight leading-none`}>
        <span className="text-[#0F1F15] dark:text-white">{SITE_CONFIG.brandPrefix}</span>
        <span className="text-[#059669] dark:text-[#34D399]">{SITE_CONFIG.brandHighlight}</span>
        <span className="text-[#14532D]/75 dark:text-[#EAB308] font-bold text-[0.82em]">
          {SITE_CONFIG.brandSuffix}
        </span>
      </span>
    </span>
  );
}
