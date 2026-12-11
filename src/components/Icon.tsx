import type { ReactNode } from 'react'

const paths = {
  overview: <path d="M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z"/>,
  analytics: <path d="M4 3v17h17M8 16v-4m5 4V8m5 8V5"/>,
  works: <path d="M3 21h18M5 21V9l8-5v17m0-12h6v12M8.5 11h1m-1 4h1m6.5-2h.5m-.5 4h.5"/>,
  expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>,
  contract: <path d="M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5"/>,
  compare: <path d="M4 7h15m-4-4 4 4-4 4m5 6H5m4-4-4 4 4 4"/>,
  requests: <><path d="M7 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-13A.5.5 0 0 1 5 20V4a.5.5 0 0 1 .5-.5H7ZM14.5 3.5V8H19M8.5 12h7M8.5 16h5"/></>,
  ready: <path d="M4 20h16M6 20V5h12v15M10 20v-7h4v7M9 9h6"/>,
  opened: <path d="m4 10 8-5 8 5H4Zm1 10h14M7 10v6m5-6v6m5-6v6M6 17h12"/>,
  construction: <path d="M4 20h16m-13 0 5-15 5 15M9 14h6m-7 3h8"/>,
  investment: <><path d="M3.5 7h17v11h-17zM3.5 7l13-3v3M3.5 10.5A3.5 3.5 0 0 0 7 7m10 0a3.5 3.5 0 0 0 3.5 3.5M7 18a3.5 3.5 0 0 0-3.5-3.5M17 18a3.5 3.5 0 0 1 3.5-3.5"/><circle cx="12" cy="12.5" r="2"/></>,
  info: <><circle cx="12" cy="12" r="8.5"/><path d="M12 11.5v4M12 8.5h.01"/></>,
  chevron: <path d="m7 10 5 5 5-5"/>,
  refresh: <><path d="M19.5 10a7.5 7.5 0 1 0-.9 6.7M19.5 5v5h-5"/></>,
} satisfies Record<string, ReactNode>

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}
