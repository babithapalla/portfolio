import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp, Award, Sparkles, TrendingUp } from 'lucide-react';

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1.35,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frameId = 0;
    const start = performance.now();
    const totalMs = duration * 1000;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / totalMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, duration]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface RadialGaugeProps {
  percent: number;
  label: string;
  displayValue: string;
  colorClass?: string;
}

export function RadialGauge({
  percent,
  label,
  displayValue,
  colorClass = 'text-[var(--accent-rose)]',
}: RadialGaugeProps) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, percent) / 100) * circumference;

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="5.5"
            className="opacity-15"
          />
          <motion.circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className={colorClass}
          />
        </svg>
        <span className="absolute font-serif text-xs font-bold">{displayValue}</span>
      </div>
      <div className="text-xs font-medium leading-snug opacity-90">{label}</div>
    </div>
  );
}

interface MiniGrowthBarsProps {
  bars?: number[];
  highlightValue: string;
  label: string;
}

export function MiniGrowthBars({
  bars = [34, 48, 66, 84, 100],
  highlightValue,
  label,
}: MiniGrowthBarsProps) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <div className="font-serif text-xl font-bold leading-tight">{highlightValue}</div>
        <div className="mt-1 text-xs font-medium opacity-90">{label}</div>
      </div>
      <div aria-hidden="true" className="flex h-12 items-end gap-1.5 pb-0.5">
        {bars.map((height, idx) => (
          <motion.span
            key={idx}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: idx * 0.08, duration: 0.45, ease: 'easeOut' }}
            style={{ height: `${height}%` }}
            className="w-2 origin-bottom rounded-t-full bg-current opacity-80"
          />
        ))}
      </div>
    </div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export function SpotlightCard({ children, className = '', innerClassName = '' }: SpotlightCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 250, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 250, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${smoothX}px ${smoothY}px, rgba(244, 122, 156, 0.16), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div onMouseMove={handleMouseMove} className={`group relative overflow-hidden ${className}`}>
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className={`relative z-10 h-full ${innerClassName}`}>{children}</div>
    </div>
  );
}

const TRAJECTORY_NODES = [
  {
    year: '2020',
    title: 'Area Sales Manager (AP)',
    metric: '110k+ Cases · #1 Launch',
    detail: 'Launched Predator Energy nationwide #1 volume & built 650+ HVO/Claw partnerships.',
    cx: 80,
    cy: 124,
  },
  {
    year: '2021',
    title: 'Business Manager of the Year',
    metric: '51% Vizag MS Share',
    detail: 'Awarded top Business Manager for category dominance & localized bottler activations.',
    cx: 270,
    cy: 96,
  },
  {
    year: '2022',
    title: 'Best ASM of the Year',
    metric: '+85% MOM · 43%+ CAGR',
    detail: 'Highest Claw billing growth nationwide & #1 performing market across HCCB.',
    cx: 470,
    cy: 64,
  },
  {
    year: '2023–Now',
    title: 'Sales & Trade Marketing Mgr',
    metric: '₹116+ Cr · 15k+ Stores',
    detail: 'Expanded to HCCB Trade Marketing: 51.3% TS / 46% AP MS gain, 72% P&G presence & 20–30% ROI lift.',
    cx: 680,
    cy: 30,
  },
];

export function CareerTrajectoryChart() {
  const [activeIdx, setActiveIdx] = useState(3);
  const active = TRAJECTORY_NODES[activeIdx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
      className="sketch-card mb-10 overflow-hidden rounded-[1.85rem] p-5 sm:p-7"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-rose)]">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Interactive Growth Trajectory · Monster Energy India</span>
          </div>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            Tap or hover any milestone along the curve to inspect Babitha&apos;s commercial momentum
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--accent-rose-soft)] px-3 py-1 text-xs font-bold text-[var(--accent-rose)]">
          <Award className="h-3.5 w-3.5" />
          <span>{active.year} · {active.metric}</span>
        </span>
      </div>

      {/* Mobile: Clean 4-Year Tap Strip (no horizontal scrolling needed!) */}
      <div className="mt-4 grid grid-cols-4 gap-2 sm:hidden" role="tablist" aria-label="Career milestones by year">
        {TRAJECTORY_NODES.map((node, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={node.year}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIdx(idx)}
              className={`min-h-[40px] cursor-pointer rounded-xl border px-2 py-2 text-center text-xs font-bold transition-all ${
                isSelected
                  ? 'border-[var(--accent-rose)] bg-[var(--accent-rose)] text-white shadow-xs dark:text-[#1a0f15]'
                  : 'border-[var(--paper-border)] bg-[var(--paper-bg)] text-[var(--ink-secondary)]'
              }`}
            >
              {node.year}
            </button>
          );
        })}
      </div>

      {/* Tablet & Desktop: Sweeping Animated Rose-Gold SVG Growth Curve */}
      <div className="mt-4 hidden sm:block">
        <svg
          viewBox="0 0 760 162"
          className="h-auto w-full"
          role="img"
          aria-label="Interactive career trajectory chart from 2020 to present"
        >
          <defs>
            <linearGradient id="roseCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e0615c" />
              <stop offset="50%" stopColor="#c73f68" />
              <stop offset="100%" stopColor="#d49422" />
            </linearGradient>
            <linearGradient id="roseAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f47a9c" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f47a9c" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Soft notebook horizontal guidelines */}
          {[36, 76, 116].map((y) => (
            <line
              key={y}
              x1="32"
              y1={y}
              x2="728"
              y2={y}
              stroke="currentColor"
              strokeDasharray="4 6"
              className="text-[var(--paper-border-strong)] opacity-45"
            />
          ))}

          {/* Filled blush area under trajectory */}
          <motion.path
            d="M 80 124 C 155 118, 200 105, 270 96 C 350 86, 405 72, 470 64 C 555 52, 615 40, 680 30 L 680 144 L 80 144 Z"
            fill="url(#roseAreaGrad)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          />

          {/* Animated stroke curve */}
          <motion.path
            d="M 80 124 C 155 118, 200 105, 270 96 C 350 86, 405 72, 470 64 C 555 52, 615 40, 680 30"
            fill="none"
            stroke="url(#roseCurveGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.25, ease: 'easeOut' }}
          />

          {/* Interactive Nodes */}
          {TRAJECTORY_NODES.map((node, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <g
                key={node.year}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r="16"
                    fill="var(--accent-rose)"
                    fillOpacity="0.18"
                  />
                )}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isSelected ? 8 : 6}
                  fill={isSelected ? 'var(--accent-rose)' : 'var(--paper-card-solid)'}
                  stroke="var(--accent-rose)"
                  strokeWidth="3"
                />
                <text
                  x={node.cx}
                  y="156"
                  textAnchor="middle"
                  className={`fill-current text-[11px] font-bold ${
                    isSelected ? 'text-[var(--accent-rose)]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {node.year}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active Node Narrative Strip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.year}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="mt-3 flex flex-col justify-between gap-2 rounded-2xl border border-dashed border-[var(--paper-border-strong)] bg-[var(--paper-bg)]/70 px-4 py-3 sm:flex-row sm:items-center"
        >
          <div>
            <span className="font-serif text-sm font-bold text-[var(--ink-primary)] sm:text-base">
              {active.title}
            </span>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)] sm:text-sm">{active.detail}</p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            {TRAJECTORY_NODES.map((n, i) => (
              <button
                key={n.year}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`Inspect ${n.year} milestone`}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  i === activeIdx
                    ? 'w-6 bg-[var(--accent-rose)]'
                    : 'w-2.5 bg-[var(--paper-border-strong)] hover:bg-[var(--accent-rose)]/60'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

const MARQUEE_ITEMS = [
  '₹116+ Cr Annual Turnover Supported',
  '92% Predator Energy AED Market Share',
  '+85% MOM Claw Billing — #1 Nationwide',
  '43%+ 4-Yr AP Zone CAGR',
  '15k+ Retail Stores Expanded',
  '110k+ Predator Launch Cases — #1 Nationally',
  'Business Manager of the Year (2021)',
  'Best ASM of the Year (2022)',
  '51.3% TS & 46% AP Market Share Gain',
  '20–30% ROI Lift on ₹1.7 Cr Trade Budget',
];

export function KineticMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Key career milestones ticker"
      className="relative my-4 overflow-hidden border-y border-dashed border-[var(--paper-border-strong)] bg-[var(--accent-rose-soft)]/55 py-3 backdrop-blur-xs"
    >
      <div className="animate-marquee flex w-max items-center gap-6 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[var(--ink-primary)] sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-rose)]" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function AmbientBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="animate-float-slow absolute -left-24 top-[18%] h-80 w-80 rounded-full opacity-30 blur-3xl dark:opacity-15"
        style={{ background: 'radial-gradient(circle, #f69cb9 0%, transparent 70%)' }}
      />
      <div
        className="animate-float-slow absolute -right-24 top-[48%] h-96 w-96 rounded-full opacity-25 blur-3xl dark:opacity-15"
        style={{
          animationDelay: '-5s',
          background: 'radial-gradient(circle, #f7be95 0%, transparent 70%)',
        }}
      />
      <div
        className="animate-float-slow absolute bottom-[10%] left-[28%] h-80 w-80 rounded-full opacity-25 blur-3xl dark:opacity-14"
        style={{
          animationDelay: '-9s',
          background: 'radial-gradient(circle, #e588ab 0%, transparent 70%)',
        }}
      />
    </div>
  );
}

export function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#top"
          aria-label="Scroll back to top"
          initial={{ opacity: 0, scale: 0.75, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 12 }}
          whileHover={{ y: -3 }}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--paper-card-solid)] text-[var(--accent-rose)] shadow-lg ring-1 ring-[var(--paper-border-strong)] backdrop-blur-md"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="opacity-15"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>
          <ArrowUp className="h-4 w-4" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
