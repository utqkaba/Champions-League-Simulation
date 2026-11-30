import type { ReactNode } from 'react'

export type IconName =
  | 'home'
  | 'grid'
  | 'receipt'
  | 'user'
  | 'chat'
  | 'bell'
  | 'search'
  | 'chevron-right'
  | 'chevron-left'
  | 'close'
  | 'check'
  | 'star'
  | 'gift'
  | 'history'
  | 'alert'
  | 'info'
  | 'snow'
  | 'wifi'
  | 'mail'
  | 'users'
  | 'location'
  | 'user-x'
  | 'gauge'
  | 'chart'
  | 'headset'
  | 'sparkles'
  | 'server'
  | 'router'
  | 'arrow-right'

const paths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  chat: (
    <>
      <rect x="2.5" y="4" width="19" height="13" rx="3.5" />
      <path d="M8 21h8" />
      <path d="M9 10.5h.01M15 10.5h.01" />
      <path d="M9 13.5a4 4 0 0 0 6 0" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  'chevron-right': <path d="m9 5 7 7-7 7" />,
  'chevron-left': <path d="m15 5-7 7 7 7" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  star: <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" />,
  gift: (
    <>
      <rect x="3" y="9" width="18" height="12" rx="2" />
      <path d="M12 9v12M3 13h18" />
      <path d="M12 9H7.5A2.5 2.5 0 1 1 10 6.5c0 1.5 2 2.5 2 2.5Zm0 0h4.5A2.5 2.5 0 1 0 14 6.5C14 8 12 9 12 9Z" />
    </>
  ),
  history: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5M12 7v5l3 2" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3 2.5 20h19L12 3Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  snow: (
    <>
      <path d="M12 2v20M4.2 6.5l15.6 11M4.2 17.5l15.6-11" />
      <path d="m9 4 3 3 3-3M9 20l3-3 3 3" />
    </>
  ),
  wifi: (
    <>
      <path d="M4 9a12 12 0 0 1 16 0M7 13a7.5 7.5 0 0 1 10 0M10.5 17a2.5 2.5 0 0 1 3 0" />
      <circle cx="12" cy="20" r=".9" fill="currentColor" />
    </>
  ),
  mail: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="3" />
      <path d="m3.5 8 7.2 5.1a2.2 2.2 0 0 0 2.6 0L20.5 8" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="9" r="3.4" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
      <path d="M16.5 5.8a3.4 3.4 0 0 1 0 6.4M18 20a6 6 0 0 0-1.6-4.1" />
    </>
  ),
  location: (
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  'user-x': (
    <>
      <circle cx="10" cy="8" r="4" />
      <path d="M3 21a7 7 0 0 1 10.4-6.2" />
      <path d="m16.5 16.5 5 5M21.5 16.5l-5 5" />
    </>
  ),
  gauge: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m12 12 4-4" />
      <path d="M12 7.5v1M16.5 12h-1M7.5 12h1" />
    </>
  ),
  chart: (
    <>
      <path d="M4 4v16h16" />
      <path d="m7 15 4-5 3 3 5-7" />
    </>
  ),
  headset: (
    <>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="2.5" y="13" width="4" height="7" rx="2" />
      <rect x="17.5" y="13" width="4" height="7" rx="2" />
      <path d="M19.5 20a3.5 3.5 0 0 1-3.5 2.5h-2" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3.5 13.6 8l4.4 1.6L13.6 11.2 12 15.7 10.4 11.2 6 9.6 10.4 8 12 3.5Z" />
      <path d="M18.5 15.5l.7 1.9 1.8.7-1.8.7-.7 1.9-.7-1.9-1.8-.7 1.8-.7.7-1.9Z" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01M11 7.5h.01M11 16.5h.01" />
    </>
  ),
  router: (
    <>
      <rect x="3" y="12" width="18" height="8" rx="2.5" />
      <path d="M8 16.5h.01M12 16.5h.01" />
      <path d="m7 8.5 2.5 3.5M17 8.5 14.5 12" />
      <path d="M5 5.5a10 10 0 0 1 14 0" />
    </>
  ),
  'arrow-right': (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
}

export default function Icon({
  name,
  className = 'h-6 w-6',
}: {
  name: IconName
  className?: string
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
