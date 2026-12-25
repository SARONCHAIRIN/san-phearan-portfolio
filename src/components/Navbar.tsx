import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#about');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((link) => link.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:pt-4 pointer-events-none">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="pointer-events-auto mx-auto flex h-14 sm:h-[62px] max-w-5xl items-center justify-between gap-4 rounded-full border border-slate-200/90 dark:border-white/10 bg-white/85 dark:bg-[#11081c]/85 px-3 sm:px-4 backdrop-blur-xl shadow-lg shadow-slate-900/5 dark:shadow-black/40 transition-colors duration-200">
        {/* Brand Zone */}
        <a
          href="#top"
          onClick={closeMenu}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 pl-0.5 pr-2 group"
        >
          <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-slate-200 dark:ring-violet-400/40 bg-gradient-to-br from-violet-600 to-blue-600">
            {!avatarError ? (
              <img
                src={portfolioData.person.photoUrl}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-full w-full object-cover object-[50%_18%]"
              />
            ) : (
              <span className="font-display text-xs font-bold text-white">
                {portfolioData.person.initials}
              </span>
            )}
          </span>
          <span className="font-display text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors duration-150">
            {portfolioData.person.name}
          </span>
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {portfolioData.navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                  isActive
                    ? 'btn-gradient-glow text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-violet-500/60 hover:text-violet-600 dark:hover:border-violet-400/60 dark:hover:text-violet-300 transition-colors duration-150 cursor-pointer shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex h-9 items-center rounded-full btn-gradient-glow px-4 text-[13px] font-semibold text-white transition-all duration-150 whitespace-nowrap shrink-0"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-violet-500/60 hover:text-violet-600 dark:hover:border-violet-400/60 dark:hover:text-violet-300 transition-colors duration-150 cursor-pointer shrink-0"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="pointer-events-auto md:hidden mx-auto mt-2 max-w-5xl rounded-2xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#11081c]/95 p-3 shadow-xl backdrop-blur-xl"
        >
          <ul className="flex flex-col gap-1">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setActiveHref(link.href);
                      closeMenu();
                    }}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'btn-gradient-glow text-white'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-1 sm:hidden">
              <a
                href="#contact"
                onClick={closeMenu}
                className="block rounded-xl btn-gradient-glow px-3.5 py-2.5 text-center text-sm font-semibold text-white"
              >
                Let&apos;s Talk
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
