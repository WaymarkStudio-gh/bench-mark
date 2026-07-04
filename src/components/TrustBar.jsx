import Container from './Container'
import Reveal from './Reveal'

const accreditations = [
  'Registered Master Builders',
  'Licensed Building Practitioners',
  'House of the Year',
  'NZ Green Building Council',
  'Certified Passive House',
]

export default function TrustBar() {
  return (
    <section aria-label="Accreditations and awards" className="border-y border-line bg-paper-2/50">
      <Container className="py-8 lg:py-9">
        <Reveal className="flex flex-col items-center gap-6 text-center lg:flex-row lg:gap-10 lg:text-left">
          <p className="shrink-0 text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted">
            Accredited &amp;
            <br className="hidden lg:block" /> award-winning
          </p>

          <span className="hidden h-8 w-px bg-line lg:block" aria-hidden="true" />

          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:flex-1 lg:justify-between lg:gap-x-6">
            {accreditations.map((name) => (
              <li
                key={name}
                className="font-display text-sm italic whitespace-nowrap text-ink/75 sm:text-base"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
