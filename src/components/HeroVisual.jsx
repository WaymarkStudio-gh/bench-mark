import { motion, useReducedMotion } from 'motion/react'

/**
 * The hero's companion panel: a charcoal card holding a self-drawing
 * architect's elevation. No external imagery — the whole thing is vector line
 * work so it stays crisp at any size and animates on entrance.
 */
export default function HeroVisual() {
  const reduce = useReducedMotion()

  const drawn = {
    hidden: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    show: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: reduce ? 0 : 1.6, ease: 'easeInOut' },
        opacity: { duration: 0.4 },
      },
    },
  }

  // Fade helper for elements we don't want to "draw" (e.g. the dashed guide,
  // where a manual strokeDasharray would fight Motion's pathLength handling).
  const fade = (delay = 0) => ({
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { delay: reduce ? 0 : delay, duration: 0.6 } },
  })

  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative aspect-[3/2] w-full overflow-hidden rounded-sm bg-charcoal shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)] ring-1 ring-black/5 lg:aspect-[4/5]"
    >
      {/* blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-cream) 1px, transparent 1px), linear-gradient(90deg, var(--color-cream) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <motion.svg
        viewBox="0 0 420 520"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        className="absolute inset-0 h-full w-full"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        aria-hidden="true"
      >
        {/* centre construction line (fades — never "draws", to keep the dashes) */}
        <motion.line
          x1="210" y1="150" x2="210" y2="474"
          stroke="var(--color-cream)" strokeWidth="1" strokeDasharray="3 6"
          strokeOpacity="0.28" variants={fade(0.3)}
        />

        {/* house outline */}
        <motion.path
          d="M140 430 V270 L210 205 L280 270 V430"
          stroke="var(--color-cream)" strokeWidth="1.75"
          strokeLinecap="round" strokeLinejoin="round" variants={drawn}
        />
        {/* eave / roof accent */}
        <motion.path
          d="M131 273 L210 199 L289 273"
          stroke="var(--color-clay-2)" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" variants={drawn}
        />

        {/* openings + ground, faded in as a group */}
        <motion.g
          stroke="var(--color-cream)" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          variants={fade(0.55)}
        >
          {/* door */}
          <path d="M193 430 V360 H227 V430" />
          {/* windows with mullions */}
          <path d="M158 300 h26 v26 h-26 Z M171 300 v26 M158 313 h26" strokeOpacity="0.85" />
          <path d="M236 300 h26 v26 h-26 Z M249 300 v26 M236 313 h26" strokeOpacity="0.85" />
          {/* chimney */}
          <path d="M256 238 V216 H269 V231" strokeOpacity="0.7" />
          {/* ground line */}
          <path d="M56 430 H364" strokeWidth="1.25" />
        </motion.g>

        {/* dimension lines — the drawing-office detail */}
        <motion.g
          stroke="var(--color-cream)" strokeWidth="1" strokeOpacity="0.32"
          variants={fade(0.8)}
        >
          <path d="M336 205 V430 M330 205 h12 M330 430 h12" />
          <path d="M140 456 H280 M140 450 v12 M280 450 v12" />
        </motion.g>

        {/* apex node */}
        <motion.circle
          cx="210" cy="205" r="3.5" fill="var(--color-clay-2)"
          variants={{
            hidden: { scale: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
            show: {
              scale: 1, opacity: 1,
              transition: { delay: reduce ? 0 : 1.25, duration: 0.4, ease: 'backOut' },
            },
          }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      </motion.svg>

      {/* legibility wash for the caption */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent"
      />

      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-cream/55">
            Fig. 01
          </span>
          <p className="mt-1 font-display text-lg text-cream">Kāinga House</p>
        </div>
        <p className="text-right text-[11px] uppercase leading-relaxed tracking-[0.2em] text-cream/55">
          Coastal residence
          <br />
          Hawke&rsquo;s Bay
        </p>
      </figcaption>
    </motion.figure>
  )
}
