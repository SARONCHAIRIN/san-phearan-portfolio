import { Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Certificates() {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading id="certificates-heading" title="Certificates" />

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolioData.certificates.map((certificate) => (
              <li
                key={certificate}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#11081c]/75 p-5 backdrop-blur-sm transition-colors duration-150 hover:border-violet-500/45 dark:hover:border-violet-400/45"
              >
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 border border-violet-200/70 dark:border-violet-400/25">
                  <Award className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="text-sm sm:text-[15px] font-medium leading-snug text-slate-800 dark:text-slate-100">
                  {certificate}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
