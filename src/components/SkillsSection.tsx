import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  CalendarRange,
  Globe2,
  Handshake,
  LayoutGrid,
  Lightbulb,
  Megaphone,
  Rocket,
  SearchCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { RESUME_DATA, type SkillItem } from '../data/resumeData';
import { HandUnderline } from './SketchDecorations';
import { LivingBikeScene } from './LivingScenes';
import { SpotlightCard } from './MotionGraphics';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Target,
  Megaphone,
  Store,
  Rocket,
  CalendarRange,
  Sparkles,
  ShoppingBag,
  LayoutGrid,
  Lightbulb,
  Globe2,
  BarChart3,
  TrendingUp,
  Wallet,
  Users,
  Handshake,
  SearchCheck,
};

type FilterCategory = 'All' | SkillItem['category'];
const CATEGORIES: FilterCategory[] = ['All', 'Strategy & GTM', 'Retail & Brand', 'Insights & Execution'];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filteredSkills =
    selectedCategory === 'All'
      ? RESUME_DATA.skills
      : RESUME_DATA.skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <p className="font-hand text-2xl font-bold text-[var(--accent-rose)] sm:text-3xl">Skills</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
            What I do and{' '}
            <span className="relative inline-block italic text-[var(--accent-rose)]">
              love doing
              <HandUnderline className="mt-0.5" />
            </span>
          </h2>
        </div>

        {/* Category filter tabs */}
        <div role="tablist" aria-label="Filter skills by domain" className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All'
                ? RESUME_DATA.skills.length
                : RESUME_DATA.skills.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[var(--accent-rose)] bg-[var(--accent-rose)] text-white shadow-xs dark:text-[#1a0f15]'
                    : 'border-[var(--paper-border)] bg-[var(--paper-card)] text-[var(--ink-secondary)] hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Main Spread: Interactive Spotlight Skill Cards + LIVING Spinning Bicycle Scene */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left: Interactive Skill Cards synced with the Bike Scene */}
        <div className="lg:col-span-7">
          <motion.div layout className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => {
                const Icon = ICON_MAP[skill.icon] ?? Sparkles;
                const isSpotlight = hoveredSkill === skill.name;
                return (
                  <motion.div
                    layout
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onClick={() =>
                      setHoveredSkill((prev) => (prev === skill.name ? null : skill.name))
                    }
                  >
                    <SpotlightCard
                      className={`sketch-card sketch-card-hover cursor-pointer rounded-2xl px-4 py-3.5 ${
                        isSpotlight ? 'border-[var(--accent-rose)] ring-1 ring-[var(--accent-rose)]/40' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--paper-border)] bg-[var(--accent-rose-soft)] text-[var(--accent-rose)] transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110">
                          <Icon className="h-[18px] w-[18px]" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                            {skill.name}
                          </div>
                          <div className="text-[11px] font-medium text-[var(--ink-muted)]">
                            {skill.category}
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right: LIVING Animated Bicycle Scene */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5"
        >
          <LivingBikeScene activeSkill={hoveredSkill} />
        </motion.div>
      </div>
    </section>
  );
}
