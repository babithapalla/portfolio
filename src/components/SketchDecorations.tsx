import { motion } from 'framer-motion';

interface SketchDividerProps {
  flip?: boolean;
  variant?: 'plane' | 'pencil' | 'sparkles';
}

export function SketchDivider({ flip = false, variant = 'plane' }: SketchDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto my-2 flex w-full max-w-5xl items-center justify-center overflow-hidden px-4 py-4 sm:py-6"
    >
      <svg
        viewBox="0 0 960 92"
        fill="none"
        className={`h-14 w-full max-w-4xl text-[var(--accent-rose)] opacity-65 sm:h-20 ${
          flip ? '-scale-x-100' : ''
        }`}
      >
        <motion.path
          d="M18 68 C 170 92, 260 12, 430 46 C 590 78, 700 18, 910 38"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="7 8"
          initial={{ pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.15, ease: 'easeInOut' }}
        />

        {variant === 'plane' && (
          <motion.g
            initial={{ opacity: 0, x: -18, y: 6 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            transform="translate(894, 20) rotate(8)"
          >
            <path
              d="M2 16 L34 4 L18 28 L14 19 L2 16 Z"
              fill="var(--paper-card-solid)"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M34 4 L14 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </motion.g>
        )}

        {variant === 'pencil' && (
          <motion.g
            initial={{ opacity: 0, rotate: -15 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            transform="translate(895, 21) rotate(22)"
          >
            <rect
              x="4"
              y="4"
              width="24"
              height="9"
              rx="2"
              fill="var(--accent-mustard)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path d="M28 4 L36 8.5 L28 13 Z" fill="var(--paper-card-solid)" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="35" cy="8.5" r="1.2" fill="currentColor" />
          </motion.g>
        )}

        {variant === 'sparkles' && (
          <motion.g
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            transform="translate(906, 22)"
          >
            <path
              d="M14 0 L17 11 L28 14 L17 17 L14 28 L11 17 L0 14 L11 11 Z"
              fill="var(--accent-rose)"
              fillOpacity="0.85"
            />
          </motion.g>
        )}
      </svg>
    </div>
  );
}

export function HandUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 18"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none h-3.5 w-full text-[var(--accent-rose)] ${className}`}
    >
      <motion.path
        d="M4 12 C 62 3, 145 16, 256 7"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function SketchSparkle({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className={className}>
      <path
        d="M16 2 L19.2 12.8 L30 16 L19.2 19.2 L16 30 L12.8 19.2 L2 16 L12.8 12.8 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FloatingMarginDoodles() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden 2xl:block">
      {/* Subtle left margin pencil sketch */}
      <svg
        viewBox="0 0 60 60"
        className="absolute left-7 top-[34%] h-10 w-10 -rotate-12 text-[var(--accent-rose)] opacity-25"
        fill="none"
      >
        <path
          d="M12 48 L17 34 L42 9 C44 7 47 7 49 9 L51 11 C53 13 53 16 51 18 L26 43 L12 48 Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M37 14 L46 23" stroke="currentColor" strokeWidth="2" />
      </svg>

      {/* Subtle right margin star & swirl */}
      <svg
        viewBox="0 0 64 64"
        className="absolute right-8 top-[58%] h-12 w-12 text-[var(--accent-mustard)] opacity-30"
        fill="none"
      >
        <path
          d="M32 8 L36 24 L52 28 L36 32 L32 48 L28 32 L12 28 L28 24 Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Subtle left bottom spiral */}
      <svg
        viewBox="0 0 60 60"
        className="absolute left-9 top-[74%] h-11 w-11 text-[var(--accent-coral)] opacity-25"
        fill="none"
      >
        <path
          d="M14 44 C 24 22, 46 24, 38 38 C 32 48, 18 40, 26 24 C 32 12, 48 12, 52 18"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
