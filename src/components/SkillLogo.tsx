interface SkillLogoProps {
  name: string;
}

export function SkillLogo({ name }: SkillLogoProps) {
  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.8 3.95 7.8 3.95l.01 2.02h4.18v.61H6.14S3.3 6.26 3.3 10.75s2.48 4.33 2.48 4.33h1.48v-2.08s-.08-2.48 2.44-2.48h4.2s2.36.04 2.36-2.28V4.41S16.62 2 11.9 2zm-2.33 1.4a.76.76 0 1 1 0 1.52.76.76 0 0 1 0-1.52z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.5 0 4.1-1.95 4.1-1.95l-.01-2.02h-4.18v-.61h5.85s2.84.32 2.84-4.17-2.48-4.33-2.48-4.33h-1.48v2.08s.08 2.48-2.44 2.48h-4.2s-2.36-.04-2.36 2.28v3.83S7.38 22 12.1 22zm2.33-1.4a.76.76 0 1 1 0-1.52.76.76 0 0 1 0 1.52z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'C/C++':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2z"
            fill="#00599C"
          />
          <path
            d="M20.7 17V7L12 12l8.7 5z"
            fill="#004482"
          />
          <path
            d="M12 22l8.7-5L12 12l-8.7 5L12 22z"
            fill="#659AD2"
            fillOpacity="0.32"
          />
          <circle cx="11.2" cy="12" r="4.6" fill="none" stroke="#fff" strokeWidth="1.9" />
          <path d="M14.3 9.2h3.4v5.6h-3.4z" fill="#004482" />
          <path
            d="M15.4 12h2.2M16.5 10.9v2.2M18.6 12h1.6M19.4 11.2v1.6"
            stroke="#fff"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M12.6 2.8c1.1 1.6-.9 2.7-.2 4.3.4.9 1.6 1.5 1.3 2.9-.2-.8-1.5-1.3-1.9-2.4-.5-1.4 1.3-2.5.8-4.8zM9.8 5c.9 1.2-.8 2.2-.2 3.5.3.7 1.3 1.2 1 2.2-.2-.6-1.2-1-1.5-1.9-.4-1.1 1.1-2 .7-3.8z"
            fill="#F89820"
          />
          <path
            d="M5.5 13h10.2c0 3.2-2.2 5.4-5.1 5.4S5.5 16.2 5.5 13z"
            fill="#5382A1"
          />
          <path
            d="M15.7 13.7h1.4a1.9 1.9 0 0 1 0 3.8h-1.8"
            fill="none"
            stroke="#5382A1"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M4.5 20h12.2"
            stroke="#5382A1"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3z" fill="#E34F26" />
          <path d="M12 3.5v17.44l5.96-1.68L19.36 3.5H12z" fill="#EF652A" />
          <path
            d="M12 9.9H8.3l-.22-2.5H12V5H5.5l.65 7.3H12V9.9zm0 6.13-.01.01-2.66-.72-.17-1.9H6.78l.33 3.74L12 18.52v-2.49z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.9v2.4h3.28l-.31 3.01-2.97.72v2.49l4.89-1.36.66-7.26H12zm0-4.9v2.4h5.75l.22-2.4H12z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#00758F" />
          <path
            d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13"
            fill="#00758F"
            fillOpacity="0.22"
            stroke="#00758F"
            strokeWidth="1.6"
          />
          <path
            d="M4.5 10c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3M4.5 14.3c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"
            fill="none"
            stroke="#F29111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Visual Studio Code':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M17.2 2.4 9.5 9.8 4.9 6.3 3 7.4v9.2l1.9 1.1 4.6-3.5 7.7 7.4L21 19.8V4.2l-3.8-1.8zm-.2 13.7-5.1-4.1 5.1-4.1v8.2z"
            fill="#007ACC"
          />
          <path
            d="M17.2 2.4 21 4.2v15.6l-3.8 1.8V2.4z"
            fill="#1F9CF0"
          />
        </svg>
      );

    case 'Microsoft Word':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect x="2.5" y="3" width="19" height="18" rx="3" fill="#2B579A" />
          <path
            d="M6.4 8h1.8l1.2 5.3L10.9 8h1.7l1.5 5.3L15.3 8h1.8l-2 8.2h-1.8L11.75 11l-1.55 5.2H8.4L6.4 8z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'PowerPoint':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect x="2.5" y="3" width="19" height="18" rx="3" fill="#D24726" />
          <path
            d="M8.5 7.5h4.2a3.3 3.3 0 0 1 0 6.6h-2.3v2.9H8.5V7.5zm1.9 1.7v3.2h2.2a1.6 1.6 0 0 0 0-3.2h-2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Excel':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect x="2.5" y="3" width="19" height="18" rx="3" fill="#217346" />
          <path
            d="M7.6 7.5h2.2l2.2 3.4 2.2-3.4h2.2l-3.3 4.8 3.5 4.9h-2.2L12 13.7l-2.4 3.5H7.4l3.5-4.9-3.3-4.8z"
            fill="#FFFFFF"
          />
        </svg>
      );

    default:
      return null;
  }
}
