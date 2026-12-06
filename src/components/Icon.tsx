import type { ReactNode } from 'react'

type IconName = 'person' | 'book' | 'scholar' | 'linkedin' | 'cv' | 'link'

const paths: Record<IconName, ReactNode> = {
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19c0-3.5 3-5.5 7-5.5s7 2 7 5.5" />
    </>
  ),
  book: (
    <>
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5V5.5z" />
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3" />
    </>
  ),
  scholar: (
    <>
      <path d="M3 10l9-5 9 5-9 5-9-5z" />
      <path d="M7 12.5v4c0 1.5 2.2 3 5 3s5-1.5 5-3v-4" />
      <path d="M21 10v6" />
    </>
  ),
  linkedin: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 11v5M8 8v.01M12 16v-5a2 2 0 0 1 4 0v5" />
    </>
  ),
  cv: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <text
        x="12"
        y="14.5"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="Axis Std, Noto Sans SC, sans-serif"
        letterSpacing="0.5"
      >
        CV
      </text>
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2" />
    </>
  ),
}

export function Icon({
  name,
  className,
  size = 16,
}: {
  name: IconName
  className?: string
  size?: number
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
