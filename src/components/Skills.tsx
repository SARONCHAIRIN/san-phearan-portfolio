import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { SkillLogo } from './SkillLogo';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            title="Skills"
            subtitle="Programming languages, web fundamentals, databases, and everyday tools."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {portfolioData.skills.map((group) => (
              <div
                key={group.category}
                className="flex flex-col rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#11081c]/75 p-5 sm:p-6 backdrop-blur-sm transition-colors duration-150 hover:border-violet-500/40 dark:hover:border-violet-400/40"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {group.category}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-violet-500/60 dark:hover:border-violet-400/60 hover:text-violet-700 dark:hover:text-violet-200 transition-colors duration-150"
                    >
                      <SkillLogo name={skill} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
