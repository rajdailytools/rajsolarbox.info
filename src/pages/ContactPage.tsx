import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Copy, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../content/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tutorial Suggestion');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: `Contact ${SITE_CONFIG.name}`,
      url: `${SITE_CONFIG.domain}/contact`,
    }),
    [],
  );

  usePageSeo({
    title: 'Contact Us | RajSolarBox.info',
    description:
      'Get in touch with RajSolarBox.info for tutorial requests, editorial corrections, or questions about the RajToolBox Network.',
    canonicalPath: '/contact',
    structuredData,
  });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 15) {
      next.message = 'Please enter a message of at least 15 characters.';
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const formatted = [
      `Website: ${SITE_CONFIG.name} (${SITE_CONFIG.parentBrand})`,
      `Topic: ${topic}`,
      `From: ${name.trim()} <${email.trim()}>`,
      '',
      message.trim(),
    ].join('\n');

    setSubmittedSummary(formatted);
    setCopiedSummary(false);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Tutorial Suggestion');
    setMessage('');
    setErrors({});
    setSubmittedSummary(null);
    setCopiedSummary(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <header className="max-w-3xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1F15] dark:text-white mb-3 headline-balance">
          Contact Us
        </h1>
        <p className="text-base leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB]">
          Have a question about a solar tutorial, want to suggest a guide topic, or spotted an
          editorial detail to clarify? Prepare your inquiry below.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Area */}
        <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 sm:p-8">
          {submittedSummary ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F1F15] dark:text-white mb-1">
                    Your Inquiry Is Ready
                  </h2>
                  <p className="text-sm leading-relaxed text-[#4B5E52] dark:text-[#A3B8AB]">
                    Your message has been validated and formatted below. Because {SITE_CONFIG.name}{' '}
                    runs as a lightweight static educational platform without storing visitor form
                    submissions on a server, you can copy your formatted inquiry for your records or
                    correspondence.
                  </p>
                </div>
              </div>

              <pre className="rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/10 dark:border-[#1E3A2A] p-4 text-xs sm:text-sm font-mono whitespace-pre-wrap text-[#1E3326] dark:text-[#CBE0D2]">
                {submittedSummary}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {copiedSummary ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSummary ? 'Copied to Clipboard' : 'Copy Formatted Inquiry'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-xl bg-[#F5FAF5] dark:bg-[#162C1F] text-[#14532D] dark:text-[#ECF5EF] text-sm font-semibold hover:bg-[#ECFDF5] transition-colors cursor-pointer"
                >
                  Write Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#0F1F15] dark:text-white mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/15 dark:border-[#1E3A2A] text-sm text-[#0F1F15] dark:text-white focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#0F1F15] dark:text-white mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/15 dark:border-[#1E3A2A] text-sm text-[#0F1F15] dark:text-white focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-semibold text-[#0F1F15] dark:text-white mb-1.5"
                >
                  Subject / Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/15 dark:border-[#1E3A2A] text-sm text-[#0F1F15] dark:text-white focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
                >
                  <option value="Tutorial Suggestion">Tutorial Topic Suggestion</option>
                  <option value="Editorial Feedback">Editorial Clarification or Correction</option>
                  <option value="RajSolarBox Companion Question">
                    Question About Solar Calculator Guides
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#0F1F15] dark:text-white mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Describe the tutorial topic, question, or feedback..."
                  className="w-full p-3.5 rounded-xl bg-[#F5FAF5] dark:bg-[#0D1C13] border border-[#14532D]/15 dark:border-[#1E3A2A] text-sm text-[#0F1F15] dark:text-white focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/20"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#059669] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Prepare Inquiry Message
              </button>
            </form>
          )}
        </div>

        {/* Publisher Details Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-[#112218] border border-[#14532D]/10 dark:border-[#1E3A2A] p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#EAB308]" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-[#0F1F15] dark:text-white">
                Platform Information
              </h2>
            </div>

            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#52665A] dark:text-[#8BA394]">Website</dt>
                <dd className="font-semibold text-[#0F1F15] dark:text-white">{SITE_CONFIG.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#52665A] dark:text-[#8BA394]">
                  Owner &amp; Founder
                </dt>
                <dd className="font-semibold text-[#0F1F15] dark:text-white">
                  {SITE_CONFIG.founder}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#52665A] dark:text-[#8BA394]">
                  Parent Brand
                </dt>
                <dd className="font-semibold text-[#059669] dark:text-[#34D399]">
                  {SITE_CONFIG.parentBrand}
                </dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#14532D]/10 dark:border-[#1E3A2A] text-xs leading-relaxed text-[#52665A] dark:text-[#96AE9F]">
              Please read our{' '}
              <Link to="/disclaimer" className="text-[#059669] dark:text-[#34D399] underline">
                Disclaimer
              </Link>{' '}
              and{' '}
              <Link to="/privacy-policy" className="text-[#059669] dark:text-[#34D399] underline">
                Privacy Policy
              </Link>{' '}
              for details on educational content scope and browser privacy.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
