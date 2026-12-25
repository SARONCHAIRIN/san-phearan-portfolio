import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/[0.07] py-10">
      <div className="mx-auto flex max-w-5xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 text-sm text-slate-500 dark:text-slate-400">
        <p>
          <span className="font-medium text-slate-700 dark:text-slate-200">
            {portfolioData.person.name}
          </span>
          <span className="mx-2 text-slate-400 dark:text-slate-600" aria-hidden="true">
            ·
          </span>
          <span>{portfolioData.person.location}</span>
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={portfolioData.person.cvUrl}
            download={portfolioData.person.cvFileName}
            className="hover:text-violet-600 dark:hover:text-sky-400 transition-colors duration-150"
          >
            CV
          </a>
          <a
            href={`mailto:${portfolioData.person.email}`}
            className="hover:text-violet-600 dark:hover:text-sky-400 transition-colors duration-150"
          >
            Email
          </a>
          <a
            href={portfolioData.person.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-violet-600 dark:hover:text-sky-400 transition-colors duration-150"
          >
            Telegram
          </a>
          <span className="font-mono text-xs tabular-nums">
            © {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
