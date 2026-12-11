import fs from 'node:fs';
import path from 'node:path';
import { TUTORIAL_CATEGORIES } from '../src/content/categories.ts';
import { SITE_CONFIG } from '../src/content/siteConfig.ts';
import { TUTORIALS } from '../src/content/tutorials.ts';

interface SitemapEntry {
  loc: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
  lastmod?: string;
}

const staticPages: SitemapEntry[] = [
  { loc: `${SITE_CONFIG.domain}/`, changefreq: 'weekly', priority: '1.0' },
  { loc: `${SITE_CONFIG.domain}/tutorials`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${SITE_CONFIG.domain}/categories`, changefreq: 'monthly', priority: '0.8' },
  { loc: `${SITE_CONFIG.domain}/about`, changefreq: 'monthly', priority: '0.7' },
  { loc: `${SITE_CONFIG.domain}/contact`, changefreq: 'monthly', priority: '0.6' },
  { loc: `${SITE_CONFIG.domain}/privacy-policy`, changefreq: 'yearly', priority: '0.4' },
  { loc: `${SITE_CONFIG.domain}/terms-and-conditions`, changefreq: 'yearly', priority: '0.4' },
  { loc: `${SITE_CONFIG.domain}/disclaimer`, changefreq: 'yearly', priority: '0.4' },
];

// Include ONLY published tutorials (drafts are strictly excluded)
const publishedTutorials = TUTORIALS.filter((tutorial) => tutorial.status === 'published');

// Include ONLY categories that contain at least one published tutorial
const activeCategorySlugs = new Set(publishedTutorials.map((t) => t.categorySlug));
const publishedCategoryPages: SitemapEntry[] = TUTORIAL_CATEGORIES.filter((cat) =>
  activeCategorySlugs.has(cat.slug),
).map((cat) => ({
  loc: `${SITE_CONFIG.domain}/category/${cat.slug}`,
  changefreq: 'weekly',
  priority: '0.8',
}));

const publishedTutorialPages: SitemapEntry[] = publishedTutorials.map((tutorial) => ({
  loc: `${SITE_CONFIG.domain}/tutorial/${tutorial.slug}`,
  changefreq: 'monthly',
  priority: '0.9',
  lastmod: tutorial.updatedDate ?? tutorial.publishedDate,
}));

const allEntries = [...staticPages, ...publishedCategoryPages, ...publishedTutorialPages];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...allEntries.map((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${entry.loc}</loc>`,
      ...(entry.lastmod ? [`    <lastmod>${entry.lastmod}</lastmod>`] : []),
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
      '  </url>',
    ];
    return lines.join('\n');
  }),
  '</urlset>',
  '',
].join('\n');

const outputPath = path.resolve(process.cwd(), 'public/sitemap.xml');
fs.writeFileSync(outputPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${allEntries.length} published URLs at ${outputPath}`);
