import Container from './Container'
import Reveal from './Reveal'
import HeroVisual from './HeroVisual'
import { Arrow } from './icons'

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <Container className="grid grid-cols-1 items-center gap-12 pt-14 pb-16 lg:grid-cols-12 lg:gap-12 lg:pt-24 lg:pb-28">
        {/* Copy */}
        <div className="lg:col-span-7 xl:col-span-6">
          <Reveal
            as="p"
            className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted"
          >
            <span className="h-px w-8 bg-clay" aria-hidden="true" />
            Hawke&rsquo;s Bay &amp; Auckland — Est. 2009
          </Reveal>

          <Reveal
            as="h1"
            id="hero-heading"
            delay={0.08}
            className="mt-6 text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-balance text-ink sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem]"
          >
            The homes others{' '}
            <span className="italic text-clay">are measured by.</span>
          </Reveal>

          <Reveal
            as="p"
            delay={0.16}
            className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-body"
          >
            Benchmark is a design-led building company crafting bespoke homes
            across New Zealand — where honest materials, exacting detail and a
            quarter-century of craft come together under one roof.
          </Reveal>

          <Reveal
            delay={0.24}
            className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm tracking-wide text-cream transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ink/90"
            >
              Start your build
              <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#work"
              className="group inline-flex items-center gap-2 text-sm text-ink"
            >
              <span className="underline decoration-line decoration-1 underline-offset-4 transition-colors group-hover:decoration-clay">
                See selected work
              </span>
              <Arrow className="h-4 w-4 text-clay transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        {/* Visual */}
        <div className="lg:col-span-5 xl:col-span-6">
          <HeroVisual />
        </div>
      </Container>
    </section>
  )
}
