import type { TimelineItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface TimelineSectionProps {
  id: string;
  heading: string;
  subtitle?: string;
  items: TimelineItem[];
}

export function TimelineSection({
  id,
  heading,
  subtitle,
  items,
}: TimelineSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading id={headingId} title={heading} subtitle={subtitle} />

          <ol className="relative space-y-6 border-l border-violet-500/30 dark:border-violet-400/25 pl-7 sm:pl-9 max-w-3xl">
            {items.map((item) => (
              <li
                key={item.id}
                className="relative rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#11081c]/75 p-5 sm:p-6 backdrop-blur-sm transition-colors duration-150 hover:border-violet-500/40 dark:hover:border-violet-400/40"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[34px] sm:-left-[42px] top-7 h-3 w-3 rounded-full border-2 border-violet-500 dark:border-sky-400 bg-[#f7f8fc] dark:bg-[#08020f]"
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs sm:text-sm tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="mt-1 text-sm sm:text-base font-medium text-violet-600 dark:text-sky-400">
                  {item.organization}
                </p>

                {item.bullets && item.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 list-disc pl-5 marker:text-violet-500/70 dark:marker:text-violet-400/70">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
