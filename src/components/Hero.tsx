import { useEffect, useState } from 'react';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface OrbitBadge {
  label: string;
  angleDeg: number;
  accent: string;
  symbol: React.ReactNode;
  floatDelay: string;
}

const orbitBadges: OrbitBadge[] = [
  {
    label: 'C/C++',
    angleDeg: -90,
    accent: 'text-indigo-500 dark:text-indigo-300',
    floatDelay: '0s',
    symbol: (
      <span className="font-display text-[13px] font-bold tracking-tight leading-none">
        C++
      </span>
    ),
  },
  {
    label: 'Java',
    angleDeg: -32,
    accent: 'text-orange-500 dark:text-orange-300',
    floatDelay: '0.9s',
    symbol: (
      <span className="font-display text-[11px] font-bold tracking-tight leading-none">
        Java
      </span>
    ),
  },
  {
    label: 'HTML',
    angleDeg: 32,
    accent: 'text-rose-500 dark:text-rose-300',
    floatDelay: '1.8s',
    symbol: (
      <span className="font-mono text-[10px] font-bold tracking-tight leading-none">
        &lt;/&gt;
      </span>
    ),
  },
  {
    label: 'MySQL',
    angleDeg: 90,
    accent: 'text-sky-600 dark:text-sky-300',
    floatDelay: '2.7s',
    symbol: (
      <span className="font-display text-[11px] font-bold tracking-tight leading-none">
        SQL
      </span>
    ),
  },
  {
    label: 'Python',
    angleDeg: 148,
    accent: 'text-amber-500 dark:text-amber-300',
    floatDelay: '3.6s',
    symbol: (
      <span className="font-display text-[13px] font-bold tracking-tight leading-none">
        Py
      </span>
    ),
  },
  {
    label: 'Visual Studio Code',
    angleDeg: -148,
    accent: 'text-blue-500 dark:text-sky-400',
    floatDelay: '4.5s',
    symbol: (
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 4l4 2v12l-4 2-9-8 9-8z" />
        <path d="M4 9l5 3-5 3" />
      </svg>
    ),
  },
];

function useTypingPhrase(phrases: string[]) {
  const [index, setIndex] = useState(0);
  const [subLength, setSubLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setSubLength(phrases[0]?.length ?? 0);
      return;
    }

    const current = phrases[index] ?? '';
    let delay = deleting ? 45 : 85;

    if (!deleting && subLength === current.length) {
      delay = 1600;
    } else if (deleting && subLength === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && subLength === current.length) {
        setDeleting(true);
      } else if (deleting && subLength === 0) {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setSubLength((prev) => prev + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phrases, index, subLength, deleting]);

  return (phrases[index] ?? '').slice(0, subLength);
}

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const typedText = useTypingPhrase(portfolioData.typingPhrases);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative mx-auto max-w-5xl px-6 pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <p className="inline-flex items-center rounded-full border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 backdrop-blur-sm">
            {portfolioData.person.location}
          </p>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] [text-wrap:balance]">
            <span className="block text-slate-900 dark:text-white">
              Hello, I&apos;m
            </span>
            <span className="mt-1 block hero-gradient-text">
              {portfolioData.person.name}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300/90">
            {portfolioData.heroSubtitle}
          </p>

          {/* Animated skill line */}
          <div
            className="mt-5 flex h-8 items-center font-mono text-base sm:text-lg font-medium"
            aria-label={`Skills include ${portfolioData.typingPhrases.join(', ')}`}
          >
            <span className="mr-2.5 text-slate-400 dark:text-slate-500" aria-hidden="true">
              &gt;
            </span>
            <span className="hero-gradient-text">{typedText}</span>
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-5 w-[2px] bg-violet-500 dark:bg-sky-400 animate-cursor-blink"
            />
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full btn-gradient-glow px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 whitespace-nowrap shrink-0"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={portfolioData.person.cvUrl}
              download={portfolioData.person.cvFileName}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 dark:hover:border-violet-400/70 hover:text-violet-600 dark:hover:text-violet-300 backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 dark:hover:border-violet-400/70 hover:text-violet-600 dark:hover:text-violet-300 backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          {/* Factual highlight strip */}
          <dl className="mt-10 flex flex-wrap items-start gap-x-9 gap-y-4">
            {portfolioData.heroHighlights.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400">
                  {item.label}
                </dt>
                <dd className="order-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column: Circular Portrait with Glowing Aura & Floating Skill Badges */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative h-[300px] w-[300px] sm:h-[360px] sm:w-[360px] lg:h-[380px] lg:w-[380px] select-none">
            {/* Soft radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full portrait-aura blur-xl"
            />

            {/* Tilted wireframe geometric squares behind circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rotate-[28deg] rounded-xl border border-violet-500/20 dark:border-violet-400/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rotate-[-16deg] rounded-xl border border-sky-500/15 dark:border-indigo-400/20"
            />

            {/* Main circular portrait */}
            <div className="absolute inset-8 sm:inset-9 overflow-hidden rounded-full border-2 border-violet-400/50 dark:border-violet-300/40 bg-gradient-to-br from-blue-600 to-indigo-900 shadow-2xl shadow-violet-900/20 dark:shadow-violet-900/50">
              {!imageError ? (
                <img
                  src={portfolioData.person.photoUrl}
                  alt={portfolioData.person.photoAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              ) : (
                <div
                  aria-label={portfolioData.person.photoAlt}
                  className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-700 to-blue-900 text-white"
                >
                  <span className="font-display text-5xl font-bold tracking-tight">
                    {portfolioData.person.initials}
                  </span>
                </div>
              )}
            </div>

            {/* Orbiting skill badges */}
            {orbitBadges.map((badge) => {
              const rad = (badge.angleDeg * Math.PI) / 180;
              const radiusPct = 42.5;
              const left = `${50 + radiusPct * Math.cos(rad)}%`;
              const top = `${50 + radiusPct * Math.sin(rad)}%`;

              return (
                <div
                  key={badge.label}
                  title={badge.label}
                  aria-label={badge.label}
                  style={{
                    left,
                    top,
                    animationDelay: badge.floatDelay,
                  }}
                  className={`orbit-badge-float absolute flex h-11 w-11 sm:h-12 sm:w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#140921]/90 shadow-lg shadow-slate-900/10 dark:shadow-black/50 backdrop-blur-md transition-colors duration-150 hover:border-violet-500/70 dark:hover:border-violet-400/70 ${badge.accent}`}
                >
                  {badge.symbol}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
