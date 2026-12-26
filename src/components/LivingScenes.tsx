import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Lightbulb, Music, Sparkles, Zap } from 'lucide-react';

function useTilt3D(strength = 7) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [strength, -strength]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-strength, strength]), {
    stiffness: 180,
    damping: 22,
  });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { rotateX, rotateY, onMouseMove, onMouseLeave };
}

const DESK_MOODS = [
  { emoji: '💡', line: 'Brewing a +51.3% TS gain!', typing: 'GTM_Strategy.deck', chip: '+51.3% TS' },
  { emoji: '⌨️', line: 'Mapping 15k+ retail stores...', typing: 'Trade_ROI_Plan.xlsx', chip: '15k+ Stores' },
  { emoji: '☕', line: 'Coffee + Consumer Insights = Growth!', typing: 'CocaCola_OU_Promo', chip: '₹116+ Cr' },
  { emoji: '🚀', line: 'Scaling brands to category leadership!', typing: 'Predator_92%_AED', chip: '20–30% ROI ↑' },
];

export function LivingDeskScene() {
  const tilt = useTilt3D(6.5);
  const [moodIndex, setMoodIndex] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [typedChars, setTypedChars] = useState(0);

  const currentMood = DESK_MOODS[moodIndex];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setMoodIndex((prev) => (prev + 1) % DESK_MOODS.length);
    }, 4600);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    setTypedChars(0);
    const fullLen = currentMood.typing.length;
    const timer = window.setInterval(() => {
      setTypedChars((c) => (c < fullLen ? c + 1 : fullLen));
    }, 65);
    return () => window.clearInterval(timer);
  }, [currentMood.typing]);

  const handleInteract = () => {
    setMoodIndex((prev) => (prev + 1) % DESK_MOODS.length);
    setBurstKey((k) => k + 1);
  };

  return (
    <div style={{ perspective: 1000 }} className="relative mx-auto w-full max-w-[430px] pt-4">
      <motion.div
        style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        onClick={handleInteract}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleInteract();
          }
        }}
        aria-label="Interactive animated Babitha at her desk — tap to cycle expressions and ideas"
        className="washi-tape living-stage group relative cursor-pointer select-none overflow-visible p-2.5"
      >
        <div className="relative overflow-hidden rounded-[1.8rem]">
          {/* Base desk artwork with gentle living breath */}
          <img
            src="./images/about-desk.webp"
            alt="Animated Babitha working at her desk with headphones, coffee, lightbulb, and laptop"
            width={864}
            height={1152}
            loading="lazy"
            decoding="async"
            className="animate-breathe aspect-[3/4] w-full rounded-[1.7rem] object-cover object-top"
          />

          {/* 1. Pulsing Golden Idea Lightbulb Halo + Radiating Light Rays */}
          <div
            aria-hidden="true"
            className="animate-bulb-pulse pointer-events-none absolute left-[65.5%] top-[32%] h-[15%] w-[20%] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 224, 102, 0.85) 0%, rgba(255, 196, 61, 0.32) 48%, transparent 72%)',
            }}
          />

          {/* 2. Rising Animated Coffee Steam Curls */}
          <svg
            aria-hidden="true"
            viewBox="0 0 60 60"
            className="pointer-events-none absolute left-[49.5%] top-[55.5%] h-[12%] w-[15%] text-white/90 drop-shadow-sm"
            fill="none"
          >
            <path
              d="M18 46 C 12 36, 24 28, 17 16"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="animate-steam-1"
            />
            <path
              d="M31 48 C 25 36, 37 26, 30 14"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="animate-steam-2"
            />
            <path
              d="M42 46 C 37 37, 46 30, 41 19"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="animate-steam-3"
            />
          </svg>

          {/* 3. Dancing Music Notes Near Headphones */}
          <div
            aria-hidden="true"
            className="animate-note-1 pointer-events-none absolute left-[21%] top-[24%] text-[#253759]"
          >
            <Music className="h-4 w-4 drop-shadow-xs" />
          </div>
          <div
            aria-hidden="true"
            className="animate-note-2 pointer-events-none absolute left-[65%] top-[21%] text-[#c73f68]"
          >
            <Music className="h-3.5 w-3.5 drop-shadow-xs" />
          </div>

          {/* 4. Floating Metric Spark Rising Gently Above Laptop */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`chip-${moodIndex}`}
              initial={{ opacity: 0, y: 12, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.9 }}
              transition={{ duration: 0.55 }}
              className="pointer-events-none absolute right-[10%] top-[44%] z-20 rounded-full border border-rose-300/80 bg-white/92 px-2.5 py-0.5 text-[10px] font-bold text-[#a52c55] shadow-sm backdrop-blur-sm"
            >
              ✦ {currentMood.chip}
            </motion.div>
          </AnimatePresence>

          {/* 5. Live Typing Activity Bar Over Laptop */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-[26%] right-[5%] z-20 flex items-center gap-1.5 rounded-xl border border-rose-300/75 bg-white/94 px-2.5 py-1.5 text-[11px] font-semibold text-[#2a1822] shadow-md backdrop-blur-md"
          >
            <span className="flex gap-0.5">
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 0.65, repeat: Infinity, delay: 0 }}
                className="h-1.5 w-1.5 rounded-full bg-[#c73f68]"
              />
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 0.65, repeat: Infinity, delay: 0.16 }}
                className="h-1.5 w-1.5 rounded-full bg-[#e0615c]"
              />
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 0.65, repeat: Infinity, delay: 0.32 }}
                className="h-1.5 w-1.5 rounded-full bg-[#d49422]"
              />
            </span>
            <span className="font-mono text-[10px] text-[#8a264b]">
              {currentMood.typing.slice(0, typedChars)}
              <span className="animate-pulse">|</span>
            </span>
          </motion.div>

          {/* 6. Interactive Sparkle Burst on Click/Tap */}
          <AnimatePresence>
            {burstKey > 0 && (
              <motion.div
                key={burstKey}
                initial={{ opacity: 1, scale: 0.35, rotate: -15 }}
                animate={{ opacity: 0, scale: 1.8, rotate: 20 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="pointer-events-none absolute left-[52%] top-[33%] z-30 -translate-x-1/2 -translate-y-1/2 text-[#c73f68]"
              >
                <Sparkles className="h-14 w-14" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle bottom interactive caption bar */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-white/88 px-3.5 py-2 text-xs text-[#2a1822] shadow-sm backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#a52c55]">
              <Lightbulb className="h-3.5 w-3.5 text-[#d49422]" />
              Tap Babitha for fresh ideas
            </span>
            <span className="font-hand text-base font-bold text-[#c73f68]">Live Scene</span>
          </div>
        </div>

        {/* Expressive Thought Bubble (safe horizontal positioning on small mobile screens) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={moodIndex}
            initial={{ opacity: 0, y: 10, scale: 0.88, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="pointer-events-none absolute -top-5 right-2 z-30 max-w-[225px] rounded-2xl rounded-bl-sm border border-[var(--paper-border-strong)] bg-[var(--paper-card-solid)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-lg sm:-right-3"
          >
            <span className="mr-1.5">{currentMood.emoji}</span>
            <span>{currentMood.line}</span>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

interface LivingBikeSceneProps {
  activeSkill?: string | null;
}

export function LivingBikeScene({ activeSkill }: LivingBikeSceneProps) {
  const tilt = useTilt3D(6.5);
  const [turbo, setTurbo] = useState(false);

  const triggerTurbo = () => {
    setTurbo(true);
    window.setTimeout(() => setTurbo(false), 1800);
  };

  return (
    <div style={{ perspective: 1000 }} className="relative mx-auto w-full max-w-[430px] pt-4">
      <motion.div
        style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        onClick={triggerTurbo}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerTurbo();
          }
        }}
        aria-label="Animated Babitha cycling through her marketing skills — tap for turbo speed"
        className={`washi-tape living-stage group relative cursor-pointer select-none overflow-visible p-2.5 transition-shadow duration-300 ${
          activeSkill ? 'ring-2 ring-[var(--accent-rose)]/45' : ''
        }`}
      >
        <div className="relative overflow-hidden rounded-[1.8rem]">
          {/* Animated cycling bounce on Babitha's bicycle artwork */}
          <img
            src="./images/skills-bike.webp"
            alt="Animated Babitha riding a yellow bicycle juggling her 16 marketing skills"
            width={864}
            height={1152}
            loading="lazy"
            decoding="async"
            className={`aspect-[3/4] w-full rounded-[1.7rem] object-cover transition-transform duration-300 ${
              turbo ? 'animate-pedal-bob scale-[1.025]' : 'animate-pedal-bob'
            }`}
          />

          {/* Exact Percentage SVG Spinning Rear Wheel Spoke Glint */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className={`pointer-events-none absolute left-[26%] top-[70.2%] h-[17.5%] w-[23.3%] opacity-60 ${
              turbo ? 'animate-wheel-spin-fast' : 'animate-wheel-spin'
            }`}
          >
            <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" strokeDasharray="18 22" />
            <line x1="50" y1="14" x2="50" y2="86" stroke="rgba(244,122,156,0.55)" strokeWidth="2" />
            <line x1="14" y1="50" x2="86" y2="50" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
          </svg>

          {/* Exact Percentage SVG Spinning Front Wheel Spoke Glint */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className={`pointer-events-none absolute left-[61.2%] top-[71.5%] h-[18%] w-[24%] opacity-60 ${
              turbo ? 'animate-wheel-spin-fast' : 'animate-wheel-spin'
            }`}
          >
            <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" strokeDasharray="18 22" />
            <line x1="50" y1="14" x2="50" y2="86" stroke="rgba(212,148,34,0.55)" strokeWidth="2" />
            <line x1="14" y1="50" x2="86" y2="50" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
          </svg>

          {/* Headphone Acoustic Beat Pulse Ring */}
          <div
            aria-hidden="true"
            className="animate-pulse-ring pointer-events-none absolute left-[43.5%] top-[35.5%] h-9 w-9 rounded-full border-2 border-[#c73f68]/60"
          />

          {/* Moving Dashed Road Speed Streaks under tires */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 24"
            className="pointer-events-none absolute bottom-[4.5%] left-[8%] h-6 w-[84%] text-[#c73f68]/60"
            fill="none"
          >
            <path
              d="M8 14 L312 14"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="14 10"
              className="animate-road-dash"
            />
          </svg>

          {/* Bottom live status pill */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-white/88 px-3.5 py-2 text-xs text-[#2a1822] shadow-sm backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#a52c55]">
              <Zap className={`h-3.5 w-3.5 ${turbo ? 'animate-bounce text-[#d49422]' : 'text-[#c73f68]'}`} />
              {turbo ? 'Turbo GTM Speed!' : 'Tap to pedal faster!'}
            </span>
            <span className="font-hand text-base font-bold text-[#c73f68]">16 Skills</span>
          </div>
        </div>

        {/* Live Synced Skill Spotlight Bubble */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkill ?? (turbo ? 'turbo' : 'idle')}
            initial={{ opacity: 0, y: 10, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="pointer-events-none absolute -top-5 left-2 z-30 max-w-[260px] rounded-2xl rounded-br-sm border border-[var(--paper-border-strong)] bg-[var(--paper-card-solid)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-lg sm:-left-3"
          >
            {turbo ? (
              <span>🚲💨 Full speed toward category leadership!</span>
            ) : activeSkill ? (
              <span className="inline-flex items-center gap-1.5 text-[var(--accent-rose)]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>Spotlight: {activeSkill}</span>
              </span>
            ) : (
              <span>🚲 Hover or tap any skill to spotlight!</span>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

const GREETINGS = [
  '👋 Say hello — let’s talk growth!',
  '🚀 Scaling FMCG brands across AP & TS',
  '📄 Grab my 1-page PDF resume anytime!',
  '✨ Excited to collaborate with your team!',
];

export function LivingPortraitScene() {
  const tilt = useTilt3D(6.5);
  const [greetIndex, setGreetIndex] = useState(0);
  const [sparkKey, setSparkKey] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setGreetIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div style={{ perspective: 1000 }} className="relative mx-auto w-full max-w-[300px] pt-4">
      <motion.div
        style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        onClick={() => {
          setGreetIndex((prev) => (prev + 1) % GREETINGS.length);
          setSparkKey((k) => k + 1);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setGreetIndex((prev) => (prev + 1) % GREETINGS.length);
            setSparkKey((k) => k + 1);
          }
        }}
        aria-label="Interactive animated portrait of Babitha Palla — tap to say hello"
        className="washi-tape living-stage relative cursor-pointer select-none overflow-visible p-2"
      >
        <div className="relative overflow-hidden rounded-[1.8rem]">
          <img
            src="./images/hero-portrait.webp"
            alt="Animated standing portrait of Babitha Palla smiling"
            width={756}
            height={1344}
            loading="lazy"
            decoding="async"
            className="animate-breathe aspect-[3/4] w-full rounded-[1.65rem] object-cover object-top"
          />

          {/* Orbiting Editorial Sparkles */}
          <motion.div
            animate={{ scale: [0.85, 1.25, 0.85], rotate: [0, 20, 0] }}
            transition={{ duration: 2.6, repeat: Infinity }}
            className="pointer-events-none absolute right-4 top-6 text-[#e0615c]"
          >
            <Sparkles className="h-5 w-5" />
          </motion.div>

          <motion.div
            animate={{ scale: [1.1, 0.8, 1.1], y: [0, -6, 0] }}
            transition={{ duration: 3.1, repeat: Infinity }}
            className="pointer-events-none absolute bottom-10 left-4 text-[#d49422]"
          >
            <Sparkles className="h-4 w-4" />
          </motion.div>

          <AnimatePresence>
            {sparkKey > 0 && (
              <motion.div
                key={sparkKey}
                initial={{ opacity: 1, scale: 0.4, rotate: -10 }}
                animate={{ opacity: 0, scale: 1.8, rotate: 20 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 text-[#c73f68]"
              >
                <Sparkles className="h-14 w-14" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Expressive Greeting Speech Bubble (mobile-safe padding) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={greetIndex}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="pointer-events-none absolute -top-5 right-2 z-30 max-w-[215px] rounded-2xl rounded-bl-sm border border-[var(--paper-border-strong)] bg-[var(--paper-card-solid)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-lg sm:-right-3"
          >
            {GREETINGS[greetIndex]}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
