import { portfolioData, type ProjectItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'order-system') {
    return (
      <div
        aria-hidden="true"
        className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-slate-100 via-violet-50/70 to-sky-50/60 dark:from-[#160a26] dark:via-[#1d0e32] dark:to-[#240d28] border-b border-slate-200/80 dark:border-white/10 px-6"
      >
        <svg
          viewBox="0 0 360 120"
          className="h-full max-h-[112px] w-full max-w-[320px] text-violet-600 dark:text-sky-400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="16"
            y="24"
            width="92"
            height="72"
            rx="10"
            className="fill-white dark:fill-[#0a0414] stroke-slate-300 dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <rect x="28" y="38" width="44" height="6" rx="3" fill="currentColor" opacity="0.9" />
          <rect x="28" y="52" width="68" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" />
          <rect x="28" y="64" width="54" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" />
          <rect x="28" y="76" width="38" height="4" rx="2" className="fill-slate-300 dark:fill-slate-600" />

          <path
            d="M114 60H134M134 60L128 54M134 60L128 66"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <rect
            x="140"
            y="24"
            width="84"
            height="72"
            rx="10"
            className="fill-white dark:fill-[#0a0414] stroke-violet-500/60 dark:stroke-violet-400/60"
            strokeWidth="1.5"
          />
          <circle
            cx="182"
            cy="52"
            r="14"
            className="fill-violet-50 dark:fill-violet-950/70 stroke-violet-500 dark:stroke-violet-400"
            strokeWidth="1.5"
          />
          <path
            d="M176 52L180 56L188 48"
            className="stroke-violet-600 dark:stroke-violet-300"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="158" y="76" width="48" height="5" rx="2.5" className="fill-slate-300 dark:fill-slate-600" />

          <path
            d="M230 60H250M250 60L244 54M250 60L244 66"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <ellipse
            cx="300"
            cy="36"
            rx="40"
            ry="11"
            className="fill-white dark:fill-[#0a0414] stroke-slate-300 dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <path
            d="M260 36V80C260 86.0751 277.909 91 300 91C322.091 91 340 86.0751 340 80V36"
            className="fill-white dark:fill-[#0a0414] stroke-slate-300 dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <path
            d="M260 58C260 64.0751 277.909 69 300 69C322.091 69 340 64.0751 340 58"
            className="stroke-slate-300 dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <ellipse
            cx="300"
            cy="36"
            rx="40"
            ry="11"
            className="fill-violet-500/15 stroke-violet-500/60 dark:stroke-sky-400/60"
            strokeWidth="1.25"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-slate-100 via-violet-50/70 to-sky-50/60 dark:from-[#160a26] dark:via-[#1d0e32] dark:to-[#240d28] border-b border-slate-200/80 dark:border-white/10 px-6"
    >
      <svg
        viewBox="0 0 360 120"
        className="h-full max-h-[112px] w-full max-w-[320px] text-violet-600 dark:text-sky-400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M42 26H140V96"
          className="stroke-slate-300 dark:stroke-white/20"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="42"
          y="26"
          width="98"
          height="10"
          rx="3"
          className="fill-violet-500/20 stroke-violet-500/70 dark:stroke-violet-400/70"
          strokeWidth="1.5"
        />

        <line
          x1="42"
          y1="50"
          x2="318"
          y2="50"
          className="stroke-slate-300 dark:stroke-slate-500"
          strokeWidth="2"
          strokeDasharray="6 4"
        />

        <path
          d="M174 50H150M150 50L158 43M150 50L158 57"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {[200, 240, 280].map((x) => (
          <g key={x}>
            <line
              x1={x}
              y1="50"
              x2={x}
              y2="60"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d={`M${x - 12} 66L${x} 59L${x + 12} 66V92H${x - 12}V66Z`}
              className="fill-white dark:fill-[#0a0414] stroke-slate-300 dark:stroke-white/20"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>
        ))}

        <rect
          x="298"
          y="20"
          width="28"
          height="18"
          rx="4"
          className="fill-white dark:fill-[#0a0414] stroke-violet-500/70 dark:stroke-violet-400/70"
          strokeWidth="1.5"
        />
        <circle cx="312" cy="29" r="3" fill="currentColor" />
        <path
          d="M286 22C282 26 282 32 286 36"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M279 18C273 24 273 34 279 40"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.4"
        />

        <line
          x1="318"
          y1="50"
          x2="318"
          y2="96"
          className="stroke-slate-300 dark:stroke-white/20"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            title="Projects"
            subtitle="Selected academic and team projects."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {portfolioData.projects.map((project) => (
              <article
                key={project.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/85 dark:bg-[#11081c]/80 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/50 dark:hover:border-violet-400/50 hover:shadow-xl hover:shadow-violet-950/10 dark:hover:shadow-violet-900/25"
              >
                <ProjectVisual type={project.visualType} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>{project.context}</span>
                    {project.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </>
                    )}
                    {project.highlights.map((item) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        <span aria-hidden="true">·</span>
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  {project.technologies.length > 0 && (
                    <ul
                      aria-label="Technologies used"
                      className="mt-auto pt-5 flex flex-wrap gap-2"
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-violet-200"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
