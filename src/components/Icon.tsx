import type { ReactNode } from "react";

const symbols = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  back: <path d="M20 12H5m6 6-6-6 6-6" />,
  external: <path d="M6 18 18 6M9 6h9v9" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  pin: <><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a12 12 0 0 1-6-6l2-2-2-5Z" />,
  message: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H7l-4 2v-5a8.5 8.5 0 0 1 7.5-14h2a8.5 8.5 0 0 1 8.5 8.5ZM8 10h8m-8 4h5" />,
  cube: <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10v10M3 7l9 5 9-5" />,
  factory: <path d="M3 21V8l6 4V8l6 4V4h4l2 17H3Zm4-4h1m3 0h1m3 0h1" />,
  award: <><circle cx="12" cy="9" r="5" /><path d="m8 13-2 8 6-3 6 3-2-8" /></>,
  book: <path d="M12 6v15M3 4h4a5 5 0 0 1 5 5 5 5 0 0 1 5-5h4v14h-4a5 5 0 0 0-5 3 5 5 0 0 0-5-3H3V4Z" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />,
  send: <path d="m3 11 18-8-6 18-4-8-8-2Zm8 2 10-10" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  users: <><circle cx="9" cy="7" r="3" /><path d="M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5v2" /></>,
  trend: <path d="m3 17 6-6 4 4 8-9m-6 0h6v6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  fit: <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof symbols;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {symbols[name]}
    </svg>
  );
}
