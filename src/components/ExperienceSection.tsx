import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ChevronDown, MapPin, TrendingUp, Trophy } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { HandUnderline } from './SketchDecorations';
import {
  CareerTrajectoryChart,
  MiniGrowthBars,
  RadialGauge,
  SpotlightCard,
} from './MotionGraphics';

const METRIC_REGEX =
  /(20–30%|43%\+\s*CAGR|4-yr|650\+\s*HVOs\/Claw\s*stores|110k\+\s*cases|15k\+\s*stores|500\+\s*stores|116\+\s*Cr|1\.7\s*Cr|\+85%\s*MOM|\+28%\s*ND|\+80%\s*SFI|85%\s*ROS|@?\d[\d.,]*\+?%)/gi;

function HighlightedBullet({ text }: { text: string }) {
  const parts = text.split(METRIC_REGEX);
  return (
    <span>
      {parts.map((part, index) => {
        if (!part) return null;
        const isMetric = index % 2 === 1;
        return isMetric ? (
          <strong key={index} className="font-semibold text-[var(--accent-rose)]">
            {part}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </span>
  );
}

function RoleVisualBoard({ roleId }: { roleId: string }) {
  if (roleId === 'sales-trade-manager') {
    return (
      <div className="space-y-3">
        {/* Top Row: Animated Radial Gauges */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-rose-300/65 bg-rose-50/90 p-3.5 text-rose-900 dark:border-rose-400/30 dark:bg-rose-950/40 dark:text-rose-100">
            <RadialGauge
              percent={72}
              displayValue="72%"
              label="Presence across Coca-Cola Platinum & Gold stores"
              colorClass="text-rose-600 dark:text-rose-400"
            />
          </div>
          <div className="rounded-2xl border border-teal-300/65 bg-teal-50/90 p-3.5 text-teal-900 dark:border-teal-400/30 dark:bg-teal-950/40 dark:text-teal-100">
            <RadialGauge
              percent={85}
              displayValue="85%"
              label="ROS across 500+ priority research stores"
              colorClass="text-teal-600 dark:text-teal-400"
            />
          </div>
        </div>

        {/* Middle Row: Animated Bar Sparklines */}
        <div className="rounded-2xl border border-amber-300/70 bg-amber-50/90 p-4 text-amber-950 dark:border-amber-400/30 dark:bg-amber-950/35 dark:text-amber-100">
          <MiniGrowthBars
            bars={[38, 52, 68, 86, 100]}
            highlightValue="₹116+ Cr Turnover"
            label="Commercial revenue & visibility + 20–30% ROI lift on ₹1.7 Cr budget"
          />
        </div>

        {/* Bottom Row: High-Impact Stat Chips */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-indigo-300/65 bg-indigo-50/85 p-3.5 text-indigo-950 dark:border-indigo-400/30 dark:bg-indigo-950/40 dark:text-indigo-100">
            <div className="font-serif text-lg font-bold">46% / 51.3%</div>
            <div className="mt-0.5 text-[11px] font-medium opacity-85">MS Gain (AP / TS)</div>
          </div>
          <div className="rounded-2xl border border-rose-300/65 bg-rose-50/85 p-3.5 text-rose-950 dark:border-rose-400/30 dark:bg-rose-950/40 dark:text-rose-100">
            <div className="font-serif text-lg font-bold">15k+ Stores</div>
            <div className="mt-0.5 text-[11px] font-medium opacity-85">+28% TS ND · +80% SFI</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* National #1 Spotlight Banner */}
      <div className="rounded-2xl border border-amber-300/75 bg-amber-50/92 p-4 text-amber-950 dark:border-amber-400/35 dark:bg-amber-950/40 dark:text-amber-100">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
          <Trophy className="h-4 w-4" />
          <span>#1 Highest Nationally</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <div>
            <div className="font-serif text-xl font-bold">110k+ Cases</div>
            <div className="text-[11px] opacity-85">Predator Energy launch</div>
          </div>
          <div>
            <div className="font-serif text-xl font-bold">+85% MOM</div>
            <div className="text-[11px] opacity-85">Claw billing nationwide</div>
          </div>
        </div>
      </div>

      {/* Animated CAGR Growth Bars */}
      <div className="rounded-2xl border border-indigo-300/65 bg-indigo-50/90 p-4 text-indigo-950 dark:border-indigo-400/30 dark:bg-indigo-950/40 dark:text-indigo-100">
        <MiniGrowthBars
          bars={[28, 46, 65, 82, 100]}
          highlightValue="43%+ 4-Yr CAGR"
          label="Top-performing AP zone market across HCCB"
        />
      </div>

      {/* Bottom Gauges / Reach */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-rose-300/65 bg-rose-50/90 p-3.5 text-rose-900 dark:border-rose-400/30 dark:bg-rose-950/40 dark:text-rose-100">
          <RadialGauge
            percent={51}
            displayValue="51%"
            label="Market share leadership in Vizag MS towns"
            colorClass="text-rose-600 dark:text-rose-400"
          />
        </div>
        <div className="flex flex-col justify-center rounded-2xl border border-teal-300/65 bg-teal-50/90 p-3.5 text-teal-900 dark:border-teal-400/30 dark:bg-teal-950/40 dark:text-teal-100">
          <div className="font-serif text-xl font-bold">650+ Stores</div>
          <div className="mt-1 text-xs font-medium opacity-90">
            Strategic HVO / Claw visibility partnerships
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({});

  const toggleRole = (id: string) => {
    setExpandedRoles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mb-10 max-w-2xl"
      >
        <p className="font-hand text-2xl font-bold text-[var(--accent-rose)] sm:text-3xl">
          Experience
        </p>
        <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
          Where my{' '}
          <span className="relative inline-block italic text-[var(--accent-rose)]">
            journey has been
            <HandUnderline className="mt-0.5" />
          </span>
        </h2>
      </motion.div>

      <CareerTrajectoryChart />

      <div className="space-y-10 md:space-y-14">
        {RESUME_DATA.experience.map((exp, idx) => {
          const reversed = idx % 2 === 1;
          const isExpanded = Boolean(expandedRoles[exp.id]);
          const primaryBullets = exp.highlights.slice(0, 4);
          const extraBullets = exp.highlights.slice(4);

          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6 }}
              className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8"
            >
              {/* Animated Visual Impact Studio Board */}
              <div
                className={`sketch-card-dashed washi-tape rounded-[1.8rem] p-5 sm:p-6 lg:col-span-5 ${
                  reversed ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="font-hand text-2xl font-bold leading-none text-[var(--accent-rose)]">
                      Live Impact Board
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      Verified performance metrics
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-rose)] font-serif text-sm font-bold text-white dark:text-[#1a0f15]">
                    {exp.number}
                  </span>
                </div>

                <RoleVisualBoard roleId={exp.id} />
              </div>

              {/* Clean, Airy Role Card with Expandable Full Details */}
              <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                <SpotlightCard className="sketch-card rounded-[1.8rem] p-6 sm:p-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-border-strong)] bg-[var(--accent-rose-soft)] px-3 py-1 text-xs font-bold tracking-wide text-[var(--accent-rose)]">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.company}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-border)] bg-[var(--paper-bg)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)]">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-rose)]" />
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[var(--ink-primary)] sm:text-[1.65rem]">
                    {exp.role}
                  </h3>

                  {exp.roleExpansion && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-rose-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-rose)] sm:text-sm">
                      <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                      <span>{exp.roleExpansion}</span>
                    </p>
                  )}

                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{exp.location}</span>
                  </div>

                  {/* Top 4 High-Impact Highlights Always Visible as Scannable Mini-Cards */}
                  <div className="mt-5 grid gap-2.5 border-t border-dashed border-[var(--paper-border)] pt-5">
                    {primaryBullets.map((bullet, bIdx) => (
                      <div
                        key={bIdx}
                        className="flex items-start gap-2.5 rounded-xl bg-[var(--paper-bg)]/65 px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose)]" />
                        <HighlightedBullet text={bullet} />
                      </div>
                    ))}

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28 }}
                          className="grid gap-2.5 overflow-hidden"
                        >
                          {extraBullets.map((bullet, bIdx) => (
                            <div
                              key={`extra-${bIdx}`}
                              className="flex items-start gap-2.5 rounded-xl bg-[var(--paper-bg)]/65 px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose)]" />
                              <HighlightedBullet text={bullet} />
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {extraBullets.length > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleRole(exp.id)}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--paper-border-strong)] bg-[var(--paper-bg)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent-rose)] transition-colors hover:bg-[var(--accent-rose)] hover:text-white dark:hover:text-[#1a0f15]"
                    >
                      <span>
                        {isExpanded
                          ? 'Show fewer highlights'
                          : `View ${extraBullets.length} more resume highlights`}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </SpotlightCard>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
