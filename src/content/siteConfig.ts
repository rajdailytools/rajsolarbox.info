import type { NetworkWebsite } from '../types/content';

export const SITE_CONFIG = {
  name: 'RajSolarBox.info',
  brandPrefix: 'Raj',
  brandHighlight: 'SolarBox',
  brandSuffix: '.info',
  domain: 'https://rajsolarbox.info',
  parentBrand: 'RajToolBox Network',
  founder: 'Raj Singh Sengar',
  tagline: 'Learn Solar Tools. Understand Solar Energy.',
  description:
    'Learn how to use solar calculators and tools with simple, practical and easy-to-follow tutorials.',
  heroEyebrow: 'Solar Tools Education · RajToolBox Network',
  heroHeadlinePrimary: 'Learn Solar Tools',
  heroHeadlineGradient: 'Step by Step',
  heroImage: '/src/assets/images/hero_solar_landscape_1796981985643.jpg',
  learningImage: '/src/assets/images/solar_rooftop_education_1796982043146.jpg',
  companionToolsUrl: 'https://rajsolarbox.online/',
  parentNetworkUrl: 'https://rajtoolbox.com/',
} as const;

export interface NavItem {
  label: string;
  shortLabel?: string;
  to: string;
}

export const MAIN_NAVIGATION: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'All Tutorials', to: '/tutorials' },
  { label: 'Solar Basics', to: '/category/solar-basics' },
  {
    label: 'Solar Calculators Guides',
    shortLabel: 'Calculators Guides',
    to: '/category/solar-system-calculators',
  },
  {
    label: 'Installation Guides',
    shortLabel: 'Installation',
    to: '/category/solar-installation-guides',
  },
  {
    label: 'Solar Battery Guides',
    shortLabel: 'Battery Guides',
    to: '/category/solar-battery-guides',
  },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const TRUST_LINKS: NavItem[] = [
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

export const NETWORK_WEBSITES: NetworkWebsite[] = [
  {
    name: 'RajSolarBox.info',
    domain: 'rajsolarbox.info',
    url: 'https://rajsolarbox.info/',
    role: 'Educational Tutorials & Guides',
    description:
      'Step-by-step usage guides, input field explanations, and solar energy educational articles explaining how solar calculators work.',
    isCurrent: true,
  },
  {
    name: 'RajSolarBox.online',
    domain: 'rajsolarbox.online',
    url: 'https://rajsolarbox.online/',
    role: 'Interactive Solar Calculators',
    description:
      'Dedicated companion website hosting practical solar calculators for panel sizing, system capacity, battery backup, and generation estimates.',
  },
  {
    name: 'RajToolBox',
    domain: 'rajtoolbox.com',
    url: 'https://rajtoolbox.com/',
    role: 'Parent Platform · Browser Utilities',
    description:
      'The parent RajToolBox Network platform offering fast, client-side browser utilities for everyday files, conversions, text, images, and math.',
  },
];

export const LEARNING_RESOURCES = [
  {
    number: '01',
    title: 'Solar Basics & Core Units',
    description:
      'Build familiarity with watts (W), kilowatts (kW), kilowatt-hours (kWh), amp-hours (Ah), and peak sun hours before entering figures into any sizing calculator.',
    to: '/category/solar-basics',
    linkLabel: 'Explore Solar Basics',
  },
  {
    number: '02',
    title: 'Calculator Usage Walkthroughs',
    description:
      'Follow structured guides covering what each input field asks for, how to read outputs accurately, and how to avoid common estimation mistakes.',
    to: '/category/solar-system-calculators',
    linkLabel: 'Browse Calculator Guides',
  },
  {
    number: '03',
    title: 'Battery & Backup Planning',
    description:
      'Understand battery voltage, depth of discharge, backup hours, and inverter efficiency when interpreting battery backup calculator results.',
    to: '/category/solar-battery-guides',
    linkLabel: 'Open Battery Guides',
  },
  {
    number: '04',
    title: 'Installation & Ongoing Care',
    description:
      'Learn foundational concepts behind roof orientation, shading factors, charge controllers, and routine solar panel maintenance.',
    to: '/category/solar-installation-guides',
    linkLabel: 'View Installation Guides',
  },
] as const;
