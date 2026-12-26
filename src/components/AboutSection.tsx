import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Flame, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { HandUnderline } from './SketchDecorations';
import { LivingDeskScene } from './LivingScenes';
import { AnimatedCounter, SpotlightCard } from './MotionGraphics';

const PILLARS = [
  {
    icon: TrendingUp,
    title: 'GTM & Growth',
    note: 'AP, TS & HCCB',
  },
  {
    icon: Flame,
    title: 'Retail Activations',
    note: 'In-store brand pull',
  },
  {
    icon: Layers,
    title: 'Product Launches',
    note: 'Insight-led wins',
  },
];

export function AboutSection() {
  const [showFullBio, setShowFullBio] = useState(false);

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Living Animated Desk Scene */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5"
        >
          <LivingDeskScene />
        </motion.div>

        {/* Right: Clean, High-Scan Editorial Story + Animated Counters */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7"
        >
          <p className="font-hand text-2xl font-bold text-[var(--accent-rose)] sm:text-3xl">
            Hello there!
          </p>

          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
            I&apos;m Babitha,{' '}
            <span className="relative inline-block italic text-[var(--accent-rose)]">
              nice to meet you
              <HandUnderline className="mt-0.5" />
            </span>
          </h2>

          {/* Concise Executive Intro First (effortless 5-second read + full summary toggle) */}
          <div className="sketch-card-dashed mt-5 rounded-2xl p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.95rem]">
              Dynamic &amp; result-oriented manager with{' '}
              <strong className="font-semibold text-[var(--ink-primary)]">6 years of experience</strong>{' '}
              driving brand growth, GTM strategy across{' '}
              <strong className="font-semibold text-[var(--ink-primary)]">
                Andhra Pradesh &amp; Telangana
              </strong>{' '}
              and Trade Marketing across the{' '}
              <strong className="font-semibold text-[var(--ink-primary)]">HCCB region</strong>.
            </p>

            <AnimatePresence initial={false}>
              {showFullBio && (
                <motion.p
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  Adept at crafting and executing integrated marketing campaigns, driving brand
                  visibility, and influencing consumer behavior through impactful in-store
                  activations and data-driven strategies. Proven track record to lead
                  cross-functional initiatives, launch new products, and deliver exponential brand
                  growth in competitive categories. Recognized for shaping market leadership through
                  insight-led campaigns, retail marketing innovations, and collaborative brand
                  building.
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setShowFullBio((v) => !v)}
              className="mt-2.5 inline-flex min-h-[32px] cursor-pointer items-center gap-1 text-xs font-bold text-[var(--accent-rose)] transition-opacity hover:opacity-80"
            >
              <span>{showFullBio ? 'Show concise view' : 'Read full executive summary'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  showFullBio ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* 4 Bold Animated Counting KPI Cards */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <SpotlightCard className="sketch-card sketch-card-hover rounded-2xl p-4">
              <div className="font-serif text-2xl font-bold text-[var(--accent-rose)] sm:text-[1.65rem]">
                <AnimatedCounter value={6} suffix="+ Yrs" />
              </div>
              <div className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">
                Commercial &amp; Trade
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">AP, TS &amp; HCCB</div>
            </SpotlightCard>

            <SpotlightCard className="sketch-card sketch-card-hover rounded-2xl p-4">
              <div className="font-serif text-2xl font-bold text-[var(--accent-rose)] sm:text-[1.65rem]">
                <AnimatedCounter value={116} prefix="₹" suffix="+ Cr" />
              </div>
              <div className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">
                Annual Turnover
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">Sales &amp; visibility</div>
            </SpotlightCard>

            <SpotlightCard className="sketch-card sketch-card-hover rounded-2xl p-4">
              <div className="font-serif text-2xl font-bold text-[var(--accent-rose)] sm:text-[1.65rem]">
                <AnimatedCounter value={15} suffix="k+" />
              </div>
              <div className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">
                Retail Stores
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">Distribution reach</div>
            </SpotlightCard>

            <SpotlightCard className="sketch-card sketch-card-hover rounded-2xl p-4">
              <div className="font-serif text-2xl font-bold text-[var(--accent-rose)] sm:text-[1.65rem]">
                <AnimatedCounter value={43} suffix="%+" />
              </div>
              <div className="mt-1 text-xs font-semibold text-[var(--ink-primary)]">
                4-Yr AP CAGR
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">Top HCCB market</div>
            </SpotlightCard>
          </div>

          {/* Compact 3 Core Pillars Strip */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-card)] px-3.5 py-2.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-rose-soft)] text-[var(--accent-rose)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--ink-primary)]">{pillar.title}</div>
                    <div className="text-[11px] text-[var(--ink-muted)]">{pillar.note}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Focus Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-rose)]" /> Focus:
            </span>
            {RESUME_DATA.focusTags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ y: -2, scale: 1.04 }}
                className="rounded-full border border-[var(--paper-border)] bg-[var(--paper-card)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
