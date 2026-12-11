import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../content/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';

export type LegalDocType = 'privacy' | 'terms' | 'disclaimer';

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalDocument {
  title: string;
  seoTitle: string;
  description: string;
  canonicalPath: string;
  intro: string;
  sections: LegalSection[];
}

const LEGAL_DOCUMENTS: Record<LegalDocType, LegalDocument> = {
  privacy: {
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy | RajSolarBox.info',
    description:
      'Privacy Policy for RajSolarBox.info under the RajToolBox Network explaining browser-local preferences and visitor privacy practices.',
    canonicalPath: '/privacy-policy',
    intro: `This Privacy Policy describes how ${SITE_CONFIG.name}, part of the ${SITE_CONFIG.parentBrand} founded by ${SITE_CONFIG.founder}, handles visitor privacy.`,
    sections: [
      {
        heading: '1. Information Stored Locally in Your Browser',
        paragraphs: [
          `${SITE_CONFIG.name} does not require visitor registration, user accounts, or logins to read tutorials and educational guides.`,
          'To improve reading comfort, the website stores only two lightweight preferences locally in your browser using localStorage: your selected color theme (Light or Dark mode) and your bookmarked tutorial slugs. This preference data stays on your device and is not transmitted to any user-account database.',
        ],
      },
      {
        heading: '2. External Links to Companion Websites',
        paragraphs: [
          `Articles and navigation links on ${SITE_CONFIG.name} may link to companion properties such as RajSolarBox.online and RajToolBox (rajtoolbox.com), or other external solar resources. Each external domain maintains its own privacy practices, which we encourage visitors to review when navigating away from ${SITE_CONFIG.name}.`,
        ],
      },
      {
        heading: '3. Educational Content & Future Updates',
        paragraphs: [
          'If analytics, advertising, or server-side form services are introduced on this domain in the future, this Privacy Policy will be updated transparently before those changes take effect.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    seoTitle: 'Terms and Conditions | RajSolarBox.info',
    description:
      'Terms and Conditions governing access and educational use of tutorials and guides published on RajSolarBox.info.',
    canonicalPath: '/terms-and-conditions',
    intro: `By accessing and reading ${SITE_CONFIG.name} (${SITE_CONFIG.parentBrand}), you agree to the following educational use terms.`,
    sections: [
      {
        heading: '1. Educational Purpose Only',
        paragraphs: [
          `${SITE_CONFIG.name} publishes solar tool tutorials, usage guides, and solar energy educational articles for informational purposes. No working calculators or paid engineering services are sold or operated on this domain.`,
        ],
      },
      {
        heading: '2. Intellectual Property',
        paragraphs: [
          `Unless stated otherwise, the website architecture, original text, graphics, and published tutorials on ${SITE_CONFIG.name} belong to ${SITE_CONFIG.founder} and the ${SITE_CONFIG.parentBrand}. Visitors may read and reference content for personal learning, but may not republish full tutorials without permission.`,
        ],
      },
      {
        heading: '3. Accuracy & Revisions',
        paragraphs: [
          'Draft entries are clearly labeled while content is being prepared. Published guides may be updated periodically to reflect clearer explanations, revised calculator interfaces, or improved educational clarity.',
        ],
      },
      {
        heading: '4. External Links',
        paragraphs: [
          'Links to RajSolarBox.online, RajToolBox, or third-party solar references are provided for convenience. Use of external websites is subject to their respective terms.',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    seoTitle: 'Disclaimer | RajSolarBox.info',
    description:
      'Educational disclaimer for RajSolarBox.info clarifying the scope of solar tool guides and solar energy articles.',
    canonicalPath: '/disclaimer',
    intro: `All guides, tutorials, and articles on ${SITE_CONFIG.name} are provided in good faith strictly for general solar education.`,
    sections: [
      {
        heading: '1. Not Licensed Electrical or Engineering Advice',
        paragraphs: [
          'Tutorials explaining how to operate solar panel sizing calculators, system capacity calculators, battery backup calculators, or electricity generation tools are educational walkthroughs only. They do not constitute licensed electrical engineering, structural assessment, financial advice, or certified solar installation design.',
        ],
      },
      {
        heading: '2. Real-World Solar Variability',
        paragraphs: [
          'Actual solar electricity production, battery autonomy, system costs, and savings vary considerably depending on local irradiance, roof angle, shading, ambient temperature, component efficiency, utility tariffs, and local electrical codes. Always consult a qualified, licensed solar installer or electrical engineer before purchasing or installing solar equipment.',
        ],
      },
      {
        heading: '3. Separation of Tutorials and Calculators',
        paragraphs: [
          `${SITE_CONFIG.name} provides educational instructions and explanations. Interactive solar calculators are hosted separately on RajSolarBox.online. ${SITE_CONFIG.founder} and ${SITE_CONFIG.parentBrand} make no guarantees regarding individual project outcomes resulting from calculator estimates.`,
        ],
      },
    ],
  },
};

export function LegalPage({ type }: { type: LegalDocType }) {
  const doc = LEGAL_DOCUMENTS[type];

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: doc.title,
          item: `${SITE_CONFIG.domain}${doc.canonicalPath}`,
        },
      ],
    }),
    [doc],
  );

  usePageSeo({
    title: doc.seoTitle,
    description: doc.description,
    canonicalPath: doc.canonicalPath,
    structuredData,
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: doc.title }]} />

      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-[#34D399] mb-2">
          {SITE_CONFIG.name} · {SITE_CONFIG.parentBrand}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-4">
          {doc.title}
        </h1>
        <p className="text-base leading-relaxed text-[#425549] dark:text-[#A8BDB0]">{doc.intro}</p>
      </header>

      <div className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-10 space-y-8">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F1F15] dark:text-white">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15.5px] leading-relaxed text-[#33463A] dark:text-[#CBE0D2]"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <div className="pt-6 border-t border-[#14532D]/10 dark:border-[#1E3A2A] flex flex-wrap items-center justify-between gap-4 text-sm text-[#52665A] dark:text-[#96AE9F]">
          <span>
            Owner &amp; Founder: <strong className="text-[#0F1F15] dark:text-white">{SITE_CONFIG.founder}</strong> ·{' '}
            {SITE_CONFIG.parentBrand}
          </span>
          <Link
            to="/contact"
            className="font-semibold text-[#059669] dark:text-[#34D399] hover:underline"
          >
            Questions? Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
