// Icone del Grimorio: disegnate a mano in SVG, tratto unico e arrotondato come un pennino.
// Sostituiscono le emoji, che cambiano aspetto da un telefono all'altro.
import type { SVGProps } from 'react'

export type IconName =
  | 'arrowLeft'
  | 'arrowRight'
  | 'speaker'
  | 'stop'
  | 'bell'
  | 'bellOff'
  | 'key'
  | 'star'
  | 'hourglass'
  | 'calendar'
  | 'lock'
  | 'check'
  | 'book'
  | 'adult'
  | 'child'
  | 'sparkle'
  | 'chevronDown'

const paths: Record<IconName, React.ReactNode> = {
  arrowLeft: (
    <>
      <path d="M20 12H5" />
      <path d="M11 5l-7 7 7 7" />
      <path d="M20 9.5l-2.5 2.5 2.5 2.5" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="M13 5l7 7-7 7" />
      <path d="M4 9.5l2.5 2.5L4 14.5" />
    </>
  ),
  speaker: (
    <>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" fillOpacity="0.18" />
      <path d="M15.5 9a4 4 0 010 6" />
      <path d="M18 6.5a7.5 7.5 0 010 11" />
    </>
  ),
  stop: <rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor" />,
  bell: (
    <>
      <path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 1.5h-15z" fill="currentColor" fillOpacity="0.18" />
      <path d="M10 20.5a2.2 2.2 0 004 0" />
    </>
  ),
  bellOff: (
    <>
      <path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 1.5h-15z" />
      <path d="M10 20.5a2.2 2.2 0 004 0" />
      <path d="M4 4l16 16" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="4" fill="currentColor" fillOpacity="0.18" />
      <path d="M11 11l8.5 8.5" />
      <path d="M16 16l2-2" />
      <path d="M18.5 18.5l1.8-1.8" />
    </>
  ),
  star: (
    <path
      d="M12 3.2l2.6 5.5 6 .7-4.4 4.1 1.2 5.9L12 16.5l-5.4 2.9 1.2-5.9-4.4-4.1 6-.7z"
      fill="currentColor"
    />
  ),
  hourglass: (
    <>
      <path d="M6.5 3.5h11M6.5 20.5h11" />
      <path d="M8 3.5c0 4.5 4 5.5 4 8.5s-4 4-4 8.5M16 3.5c0 4.5-4 5.5-4 8.5s4 4 4 8.5" />
      <path d="M9.5 18.5L12 15l2.5 3.5z" fill="currentColor" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
      <circle cx="12" cy="15" r="1.6" fill="currentColor" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor" fillOpacity="0.18" />
      <path d="M8 10.5V8a4 4 0 018 0v2.5" />
      <path d="M12 14.5v2.5" />
    </>
  ),
  check: <path d="M4.5 12.5l5 5 10-11" />,
  book: (
    <>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" />
      <path d="M12 6.5v13" />
    </>
  ),
  adult: (
    <>
      <circle cx="8" cy="5.5" r="2.5" />
      <path d="M4 21v-6.5a4 4 0 018 0V21" />
      <circle cx="16.5" cy="10" r="2" />
      <path d="M13.5 21v-4.5a3 3 0 016 0V21" />
    </>
  ),
  child: (
    <>
      <circle cx="12" cy="7" r="2.8" />
      <path d="M7.5 21v-5.5a4.5 4.5 0 019 0V21" />
      <path d="M9 3.5l3-2 3 2" />
    </>
  ),
  sparkle: (
    <path
      d="M12 2.5c.7 4.6 2.4 6.6 7 7.5-4.6.9-6.3 2.9-7 7.5-.7-4.6-2.4-6.6-7-7.5 4.6-.9 6.3-2.9 7-7.5z"
      fill="currentColor"
    />
  ),
  chevronDown: <path d="M6 9.5l6 6 6-6" />,
}

interface Props extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  size?: number | string
}

export function Icon({ name, size = '1em', className = '', ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`icon ${className}`}
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
