import Container from './Container'
import Reveal from './Reveal'
import { Arrow, IconNewBuild, IconRenovation, IconHeritage } from './icons'

const services = [
  {
    n: '01',
    Icon: IconNewBuild,
    title: 'Architectural New Builds',
    desc: 'Ground-up homes built in close partnership with your architect — or ours — from the first line to the final handover.',
    points: ['Design & build', 'Fixed-price certainty', 'Master Build guarantee'],
  },
  {
    n: '02',
    Icon: IconRenovation,
    title: 'Renovations & Additions',
    desc: 'Considered extensions and full renovations that respect the original home and quietly raise its standard.',
    points: ['Structural remodels', 'Heritage-sensitive work', 'Live-in staging'],
  },
  {
    n: '03',
    Icon: IconHeritage,
    title: 'Restoration & Craft',
    desc: 'Specialist restoration that returns period homes to their best — detailed to stand for another hundred years.',
    points: ['Period detailing', 'Traditional joinery', 'Conservation care'],
  },
]

function ServiceCard({ n, Icon, title, desc, points, index }) {
  return (
    <Reveal
      delay={index * 0.08}
      className="group relative flex flex-col bg-paper p-8 transition-colors duration-500 hover:bg-paper-2 lg:p-10"
    >
      {/* accent rule that draws across the top on hover */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-clay transition-transform duration-500 ease-out group-hover:scale-x-100" />

      <div className="flex items-center justify-between">
        <span className="font-display text-sm tracking-widest text-clay">{n}</span>
        <Icon className="h-7 w-7 text-ink/70 transition-colors duration-300 group-hover:text-clay" />
      </div>

      <h3 className="mt-8 text-xl text-ink sm:text-2xl">{title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-pretty text-body">{desc}</p>

      <ul className="mt-6 space-y-2.5">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-2.5 text-sm text-muted">
            <span className="h-1 w-1 shrink-0 rounded-full bg-clay/70" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="mt-auto inline-flex items-center gap-2 pt-9 text-sm text-ink"
        aria-label={`Explore ${title}`}
      >
        <span className="relative">
          Explore
          <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-clay transition-[width] duration-300 ease-out group-hover:w-full" />
        </span>
        <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24">
      <Container className="py-20 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal
              as="p"
              className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted"
            >
              <span className="h-px w-8 bg-clay" aria-hidden="true" />
              What we build
            </Reveal>
            <Reveal
              as="h2"
              id="services-heading"
              delay={0.06}
              className="mt-5 text-3xl leading-tight text-balance text-ink sm:text-4xl lg:text-[2.9rem]"
            >
              Three disciplines, <span className="italic">one standard.</span>
            </Reveal>
          </div>

          <Reveal
            as="p"
            delay={0.12}
            className="max-w-sm text-pretty text-body lg:text-right"
          >
            Whatever the brief, every Benchmark project is held to the same
            measure of craft, transparency and care.
          </Reveal>
        </div>

        {/* Cards joined by hairlines: a 1px gap over a line-coloured backdrop. */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.n} index={index} {...service} />
          ))}
        </div>
      </Container>
    </section>
  )
}
