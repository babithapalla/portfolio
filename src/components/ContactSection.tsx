import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Check, Copy, Download, Eye, Linkedin, Mail, Phone } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { HandUnderline } from './SketchDecorations';
import { LivingPortraitScene } from './LivingScenes';
import { SpotlightCard } from './MotionGraphics';

interface ContactSectionProps {
  onOpenResumePreview: () => void;
}

export function ContactSection({ onOpenResumePreview }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pt-16 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Interactive Living Portrait of Babitha waving hello! */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4"
        >
          <LivingPortraitScene />
        </motion.div>

        {/* Right: Say Hello Heading + Contact Cards + Resume Download Bar */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="text-center lg:text-left"
          >
            <p className="font-hand text-3xl font-bold text-[var(--accent-rose)]">Say hello</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
              Let&apos;s build something{' '}
              <span className="relative inline-block italic text-[var(--accent-rose)]">
                remarkable together!
                <HandUnderline className="mt-1" />
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-base text-[var(--ink-secondary)]">
              Open to strategic Sales, Trade Marketing &amp; GTM leadership conversations. Reach out
              directly or grab my resume below.
            </p>
          </motion.div>

          {/* Three Interactive Spotlight Contact Cards */}
          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {/* Email */}
            <SpotlightCard
              className="sketch-card sketch-card-hover h-full rounded-[1.5rem] p-5 text-center"
              innerClassName="flex flex-col items-center justify-between"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-rose-soft)] text-[var(--accent-rose)]">
                <Mail className="h-5 w-5" />
              </div>
              <div className="mt-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Email
                </div>
                <a
                  href={RESUME_DATA.contact.emailHref}
                  className="mt-1 block break-all text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-rose)]"
                >
                  {RESUME_DATA.contact.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(RESUME_DATA.contact.email, 'email')}
                className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--paper-border)] bg-[var(--paper-bg)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </SpotlightCard>

            {/* Phone */}
            <SpotlightCard
              className="sketch-card sketch-card-hover h-full rounded-[1.5rem] p-5 text-center"
              innerClassName="flex flex-col items-center justify-between"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-rose-soft)] text-[var(--accent-rose)]">
                <Phone className="h-5 w-5" />
              </div>
              <div className="mt-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Phone
                </div>
                <a
                  href={RESUME_DATA.contact.phoneHref}
                  className="mt-1 block text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-rose)]"
                >
                  {RESUME_DATA.contact.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(RESUME_DATA.contact.phone, 'phone')}
                className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--paper-border)] bg-[var(--paper-bg)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </SpotlightCard>

            {/* LinkedIn */}
            <SpotlightCard
              className="sketch-card sketch-card-hover h-full rounded-[1.5rem] p-5 text-center"
              innerClassName="flex flex-col items-center justify-between"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-rose-soft)] text-[var(--accent-rose)]">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="mt-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  LinkedIn
                </div>
                <a
                  href={RESUME_DATA.contact.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-rose)]"
                >
                  babitha-palla
                </a>
              </div>
              <a
                href={RESUME_DATA.contact.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-border)] bg-[var(--paper-bg)] px-3.5 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
              >
                <span>Connect</span>
              </a>
            </SpotlightCard>
          </div>

          {/* Resume Download & Preview Banner */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="sketch-card-dashed mt-6 flex flex-col items-center justify-between gap-4 rounded-[1.5rem] px-5 py-4 text-center sm:flex-row sm:text-left"
          >
            <div>
              <p className="font-hand text-2xl font-bold text-[var(--accent-rose)]">
                Take Babitha&apos;s CV with you
              </p>
              <p className="text-xs text-[var(--ink-secondary)]">
                Complete 1-page print-ready PDF resume.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={RESUME_DATA.resumePdfPath}
                download="Babitha_Palla_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-rose)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 dark:text-[#1a0f15]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--paper-border-strong)] bg-[var(--paper-card-solid)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
              >
                <Eye className="h-4 w-4" />
                <span>Preview PDF</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-dashed border-[var(--paper-border)] pt-7 text-sm text-[var(--ink-muted)] sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="font-hand text-3xl font-bold text-[var(--ink-primary)]">
            Babitha<span className="text-[var(--accent-rose)]">.</span>
          </span>
          <span className="text-xs">· Sales &amp; Trade Marketing Portfolio</span>
        </div>

        <p className="text-xs">
          © {new Date().getFullYear()} {RESUME_DATA.name}. Crafted on blush sketchbook paper.
        </p>

        <a
          href="#top"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-border)] bg-[var(--paper-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to top</span>
        </a>
      </footer>

      {/* Toast notification on copy */}
      <AnimatePresence>
        {copiedField && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--paper-bg)] shadow-lg"
          >
            {copiedField === 'email' ? 'Email copied to clipboard!' : 'Phone number copied to clipboard!'}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
