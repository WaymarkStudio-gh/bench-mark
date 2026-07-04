import Container from './Container'

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 text-center sm:flex-row sm:text-left">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-lg text-ink">Benchmark</span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
            Building&nbsp;Co.
          </span>
        </div>

        <p className="text-sm text-muted">
          © 2026 Benchmark Building Co. — Hawke&rsquo;s Bay, Aotearoa New Zealand
        </p>

        <a
          href="mailto:studio@benchmark.co.nz"
          className="text-sm text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-clay"
        >
          studio@benchmark.co.nz
        </a>
      </Container>
    </footer>
  )
}
