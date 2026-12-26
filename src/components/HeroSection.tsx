import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Eye, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface HeroSectionProps {
  onOpenResumePreview: () => void;
}

export function HeroSection({ onOpenResumePreview }: HeroSectionProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [videoEnded, setVideoEnded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);

  const videoSrc = isDesktop
    ? './media/babitha-writing.mp4'
    : './media/babitha-writing-mobile.mp4';

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    setVideoEnded(false);
    setRevealed(false);
    setProgress(0);

    if (prefersReducedMotion) {
      const jumpToEnd = () => {
        if (vid.duration) {
          vid.currentTime = Math.max(0, vid.duration - 0.12);
          vid.pause();
          setVideoEnded(true);
          setRevealed(true);
          setProgress(100);
        }
      };
      if (vid.readyState >= 1) jumpToEnd();
      else vid.addEventListener('loadedmetadata', jumpToEnd, { once: true });
      return;
    }

    const playPromise = vid.play();
    if (playPromise) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setRevealed(true);
        });
    }
  }, [videoSrc, prefersReducedMotion]);

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.duration) {
      setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
    }
    const revealAt = isDesktop ? 6.8 : 6.6;
    if (!revealed && vid.currentTime >= revealAt) {
      setRevealed(true);
    }
  };

  const handleReplay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setVideoEnded(false);
    setRevealed(false);
    setProgress(0);
    vid.currentTime = 0;
    vid.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const handleTogglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (videoEnded) {
      handleReplay();
      return;
    }
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleSkipIntro = () => {
    const vid = videoRef.current;
    if (vid && vid.duration) {
      vid.currentTime = Math.max(0, vid.duration - 0.12);
      vid.pause();
    }
    setIsPlaying(false);
    setVideoEnded(true);
    setRevealed(true);
    setProgress(100);
  };

  return (
    <section
      id="top"
      className={`relative flex h-[100svh] min-h-[600px] w-full flex-col overflow-hidden pt-[62px] sm:pt-[66px] ${
        isDesktop ? 'bg-[#f6ede3]' : 'bg-[#fbf6ee]'
      }`}
    >
      {/* Full-Screen Stage Positioned Cleanly Below Navbar — Zero Head Cropping on Any Screen */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden pb-28 sm:pb-24 md:pb-20">
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={isDesktop ? undefined : './images/hero-portrait.webp'}
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => {
            setIsPlaying(false);
            setVideoEnded(true);
            setRevealed(true);
            setProgress(100);
          }}
          aria-label="Full-screen animation of Babitha Palla writing her name"
          className="h-full w-full object-contain object-top transition-[filter] duration-300 dark:brightness-[0.95]"
        />

        {/* Subtle side edge blend on ultra-wide monitors so video melts naturally into the paper stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isDesktop
              ? 'radial-gradient(ellipse 85% 95% at 50% 45%, transparent 65%, rgba(253,241,244,0.42) 100%)'
              : 'radial-gradient(ellipse 92% 92% at 50% 44%, transparent 70%, rgba(253,241,244,0.38) 100%)',
          }}
        />
      </div>

      {/* Soft bottom pink-paper feathering into page flow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--paper-bg)] via-[var(--paper-bg)]/55 to-transparent md:h-36"
      />

      {/* Top-right Playback / Skip / Replay floating pills */}
      <div className="absolute right-3.5 top-[74px] z-30 flex items-center gap-2 sm:right-6">
        {!videoEnded && !revealed && (
          <button
            type="button"
            onClick={handleSkipIntro}
            className="min-h-[36px] cursor-pointer rounded-full border border-rose-900/15 bg-white/88 px-3.5 py-1.5 text-xs font-semibold text-[#2a1822] shadow-sm backdrop-blur-md transition hover:bg-white hover:text-[#c73f68]"
          >
            Skip intro
          </button>
        )}

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={
            videoEnded ? 'Replay writing animation' : isPlaying ? 'Pause animation' : 'Play animation'
          }
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-rose-900/15 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#2a1822] shadow-sm backdrop-blur-md transition hover:bg-white hover:text-[#c73f68]"
        >
          {videoEnded ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay</span>
            </>
          ) : isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      {/* Semantic H1 for SEO & screen readers */}
      <h1 className="sr-only">
        Babitha Palla — Sales Manager (AP &amp; TS) and Trade Marketing Manager (HCCB Region) at Monster Energy India
      </h1>

      {/* Floating Glassmorphic Bottom Hero Action Dock */}
      <div className="absolute inset-x-0 bottom-3.5 z-20 mx-auto max-w-6xl px-3.5 sm:bottom-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`relative mx-auto overflow-hidden rounded-[1.75rem] border border-[var(--paper-border-strong)] bg-[var(--paper-card)] px-4 py-3 shadow-[0_20px_48px_-14px_rgba(165,45,88,0.28)] backdrop-blur-xl transition-all duration-500 sm:px-6 sm:py-3.5 ${
            revealed ? 'ring-2 ring-[var(--accent-rose)]/35' : ''
          }`}
        >
          {/* Delicate hairline writing-progress ribbon across top edge of dock */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-[var(--paper-border)]/40"
          >
            <div
              className="h-full bg-gradient-to-r from-[var(--accent-rose)] via-[var(--accent-coral)] to-[var(--accent-mustard)] transition-[width] duration-200 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-col items-center justify-between gap-2.5 md:flex-row">
            {/* Left Identity Strip */}
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-rose-soft)] px-3 py-0.5 text-[11px] font-bold tracking-wide text-[var(--accent-rose)]">
                <Sparkles className="h-3 w-3" />
                <span>MONSTER ENERGY INDIA · 6+ YRS FMCG</span>
              </div>
              <p className="mt-1 font-serif text-[0.95rem] font-semibold text-[var(--ink-primary)] sm:text-lg">
                Sales Manager (AP &amp; TS){' '}
                <span className="font-hand text-2xl font-bold text-[var(--accent-rose)]">
                  · Trade Marketing &amp; GTM
                </span>
              </p>
            </div>

            {/* Right Instant CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <a
                href="#about"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-4.5 py-2 text-xs font-semibold text-[var(--paper-bg)] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-rose)] hover:text-white sm:px-5 sm:text-sm dark:hover:text-[#1a0f15]"
              >
                <span>Explore Journey</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>

              <a
                href={RESUME_DATA.resumePdfPath}
                download="Babitha_Palla_Resume.pdf"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--paper-border-strong)] bg-[var(--paper-card-solid)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] sm:text-sm"
              >
                <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--paper-border)] bg-[var(--paper-bg)]/80 px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] sm:text-sm"
              >
                <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Preview CV</span>
                <span className="sm:hidden">CV</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Scroll nudge */}
        <div className="mt-2 hidden justify-center md:flex">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper-card)]/85 px-3.5 py-0.5 text-[11px] font-semibold text-[var(--ink-muted)] shadow-xs backdrop-blur-sm transition-colors hover:text-[var(--accent-rose)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3 w-3 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
