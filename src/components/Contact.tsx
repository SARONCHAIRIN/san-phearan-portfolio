import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = portfolioData.person.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = email;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-slate-200/80 dark:border-white/[0.07] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            title="Contact"
            subtitle="Feel free to reach out by email or Telegram for internship and junior IT opportunities."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#11081c]/75 p-6 backdrop-blur-sm transition-colors duration-150 hover:border-violet-500/45 dark:hover:border-violet-400/45">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 dark:bg-violet-500/15 text-violet-600 dark:text-violet-300 border border-violet-200/70 dark:border-violet-400/25">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Email
                  </h3>
                  <a
                    href={`mailto:${portfolioData.person.email}`}
                    className="mt-1 block break-all text-base font-medium text-slate-700 dark:text-slate-200 hover:text-violet-600 dark:hover:text-sky-400 transition-colors duration-150"
                  >
                    {portfolioData.person.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${portfolioData.person.email}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full btn-gradient-glow px-5 py-2 text-sm font-semibold text-white transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  Send Email
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 bg-transparent px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-violet-500 dark:hover:border-violet-400/70 hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-violet-600 dark:text-sky-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#11081c]/75 p-6 backdrop-blur-sm transition-colors duration-150 hover:border-violet-500/45 dark:hover:border-violet-400/45">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-200/70 dark:border-sky-400/25">
                  <Send className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Telegram
                  </h3>
                  <a
                    href={portfolioData.person.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-base font-medium text-slate-700 dark:text-slate-200 hover:text-violet-600 dark:hover:text-sky-400 transition-colors duration-150"
                  >
                    {portfolioData.person.telegramHandle}
                  </a>
                </div>
              </div>

              <div>
                <a
                  href={portfolioData.person.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 bg-transparent px-5 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500 dark:hover:border-violet-400/70 hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Open Telegram
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
