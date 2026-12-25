import { Download, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface AboutProps {
  onPreviewCv: () => void;
}

export function About({ onPreviewCv }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading id="about-heading" title="About" />

          <div className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#11081c]/75 p-6 sm:p-8 backdrop-blur-sm">
            <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              {portfolioData.about}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-slate-200/80 dark:border-white/10 pt-7">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Languages
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  {portfolioData.languages.map((lang, index) => (
                    <span key={lang.name}>
                      {index > 0 && (
                        <span className="mx-2 text-slate-400 dark:text-slate-600" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <span className="font-medium text-slate-800 dark:text-slate-100">
                        {lang.name}
                      </span>{' '}
                      ({lang.level.toLowerCase()})
                    </span>
                  ))}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Interests
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {portfolioData.interests.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200/80 dark:border-white/10 pt-6">
              <button
                type="button"
                onClick={onPreviewCv}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 bg-transparent px-4 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-violet-500 dark:hover:border-violet-400/70 hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View CV
              </button>

              <a
                href={portfolioData.person.cvUrl}
                download={portfolioData.person.cvFileName}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-violet-600 dark:text-sky-400 hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
