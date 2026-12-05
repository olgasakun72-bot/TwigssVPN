const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const GithubIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

export const DownloadIcon = ({ size = 15, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
    <path d="M8 2v8m0 0 3-3m-3 3L5 7M2.5 12.5h11" />
  </svg>
);

export const WindowsIcon = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
    <path d="M0 2.4 6.6 1.5v6.1H0V2.4Zm7.5-1 8.5-1.2v7.4H7.5V1.4ZM0 8.5h6.6v6.1L0 13.6V8.5Zm7.5 0H16v7.4l-8.5-1.2V8.5Z" />
  </svg>
);

export const CopyIcon = ({ size = 13, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.6" />
    <path d="M10.5 5.5V4a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5" />
  </svg>
);

export const CheckIcon = ({ size = 13, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
    <path d="m3 8.5 3.2 3.2L13 4.8" />
  </svg>
);

export const ClockIcon = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
    <circle cx="8" cy="8" r="5.8" />
    <path d="M8 4.8V8l2.2 1.4" />
  </svg>
);

export const ChevronIcon = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
    <path d="m4 6 4 4 4-4" />
  </svg>
);

export const ArrowIcon = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
    <path d="M3 8h10m0 0-4-4m4 4-4 4" />
  </svg>
);

export const AppleIcon = ({ size = 13, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
    <path d="M11.1 8.5c0-1.6 1.3-2.4 1.4-2.4-.8-1.1-2-1.3-2.4-1.3-1-.1-2 .6-2.5.6s-1.3-.6-2.2-.6c-1.1 0-2.2.7-2.8 1.7-1.2 2.1-.3 5.2.9 6.9.6.8 1.3 1.7 2.2 1.7.9 0 1.2-.6 2.3-.6s1.4.6 2.3.6c1 0 1.6-.9 2.2-1.7.7-1 1-2 1-2.1-.1 0-2-.8-2.4-2.8ZM9.6 3.5c.5-.6.8-1.4.7-2.2-.7 0-1.6.5-2.1 1.1-.5.5-.9 1.4-.8 2.2.8.1 1.7-.4 2.2-1.1Z" />
  </svg>
);

export const LinuxIcon = ({ size = 13, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
    <path d="M8 0c-1.4 0-2 1.2-2 2.6 0 .8-.2 1.3-.6 2C4.8 5.6 4.4 6.7 4.4 7.6c0 .5-.2.9-.5 1.3-.5.7-.9 1.5-.9 2.4 0 .8.3 1.4.2 2.1-.1.7-.4 1.3-.4 1.6 0 .5.4.8.9.8.6 0 1-.4 1.4-.9.4.3.9.5 1.5.5h3c.6 0 1.1-.2 1.5-.5.4.5.8.9 1.4.9.5 0 .9-.3.9-.8 0-.3-.3-.9-.4-1.6-.1-.7.2-1.3.2-2.1 0-.9-.4-1.7-.9-2.4-.3-.4-.5-.8-.5-1.3 0-.9-.4-2-1-3-.4-.7-.6-1.2-.6-2C10 1.2 9.4 0 8 0ZM6.8 2.5c.3 0 .6.4.6.9s-.3.9-.6.9-.6-.4-.6-.9.3-.9.6-.9Zm2.4 0c.3 0 .6.4.6.9s-.3.9-.6.9-.6-.4-.6-.9.3-.9.6-.9ZM8 5.1c.6 0 1.3.5 1.3.8 0 .3-.6.9-1.3.9s-1.3-.6-1.3-.9c0-.3.7-.8 1.3-.8Z" />
  </svg>
);

export const AndroidIcon = ({ size = 13, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
    <path d="M3.7 6.2h8.6c.4 0 .7.3.7.7v4.4c0 .4-.3.7-.7.7h-.6v2.2a.9.9 0 0 1-1.8 0V12h-1.8v2.2a.9.9 0 0 1-1.8 0V12H4.3v2.2a.9.9 0 0 1-1.8 0V12h-.6a.7.7 0 0 1-.7-.7V6.9c0-.4.3-.7.7-.7Z" />
    <path d="M4.3 5.7a3.9 3.9 0 0 1 1.5-2.6L5.1 2a.3.3 0 0 1 .5-.3l.8 1.2a4.6 4.6 0 0 1 3.2 0l.8-1.2a.3.3 0 0 1 .5.3l-.7 1.1a3.9 3.9 0 0 1 1.5 2.6H4.3Z" fill="#111215" />
    <path d="M6.1 4.3a.4.4 0 1 0 0-.8.4.4 0 0 0 0 .8Zm3.8 0a.4.4 0 1 0 0-.8.4.4 0 0 0 0 .8Z" fill="#34d399" />
  </svg>
);
