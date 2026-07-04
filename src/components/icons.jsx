/* Thin, uniform 1.5px line icons drawn on a 24px grid. Decorative by default. */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function Arrow({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconNewBuild({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M10 20v-5h4v5" />
    </svg>
  )
}

export function IconRenovation({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M3 20h18" />
      <path d="M4 20V9h9v11" />
      <path d="M13 20v-7h7v7" />
      <path d="M16 13V9.5" />
    </svg>
  )
}

export function IconHeritage({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 8l8-4 8 4" />
      <path d="M5 8h14" />
      <path d="M7 8v9M12 8v9M17 8v9" />
      <path d="M4 20h16" />
    </svg>
  )
}
