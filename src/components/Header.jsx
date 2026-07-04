import Container from './Container'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <a
          href="#top"
          className="flex items-baseline gap-2"
          aria-label="Benchmark — home"
        >
          <span className="font-display text-xl tracking-tight text-ink">
            Benchmark
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.18em] text-muted sm:inline">
            Building&nbsp;Co.
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm text-body transition-colors hover:text-ink"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-clay transition-[width] duration-300 ease-out group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm text-cream transition-transform duration-300 ease-out hover:-translate-y-0.5"
        >
          Start a project
        </a>
      </Container>
    </header>
  )
}
