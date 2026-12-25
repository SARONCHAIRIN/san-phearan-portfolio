interface SectionHeadingProps {
  id?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2
        id={id}
        className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]"
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className="mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-400"
      />
      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
