import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <div className="divide-y divide-[#14532D]/10 dark:divide-[#1E3A2A] rounded-2xl border border-[#14532D]/10 dark:border-[#1E3A2A] bg-white dark:bg-[#112218] overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `faq-btn-${item.id ?? idx}`;
        const panelId = `faq-panel-${item.id ?? idx}`;

        return (
          <div key={item.id ?? item.question}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F5FAF5]/80 dark:hover:bg-[#162C1F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#059669]"
            >
              <span className="font-display text-[16px] font-semibold text-[#0F1F15] dark:text-white leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#059669] dark:text-[#34D399] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-6 pb-5 pt-1 text-[15px] leading-relaxed text-[#425549] dark:text-[#A8BDB0]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
