import './Strategy.css'

const PRIORITIES = [
  {
    tier: 'P0',
    name: 'pHix + Snaps',
    why: 'Demoable in 10 seconds; metabolic/cravings lane; centerpiece of enrollment kits.',
    trend: 'Metabolic health · social commerce',
  },
  {
    tier: 'P0',
    name: 'VeraCell',
    why: 'Longevity / cellular pairing; featured with pHix in Starter & Builder kits.',
    trend: 'Gut · immune · healthy aging',
  },
  {
    tier: 'P1',
    name: 'pHit + Pro-Active Greens',
    why: 'Daily habit stack for energy and weight conversations; easy sample packs.',
    trend: 'Greens · metabolism',
  },
  {
    tier: 'P1',
    name: 'X-Caps',
    why: 'Gas still elevated vs last year; unique second door vs wellness-only brands.',
    trend: 'Fuel economy · cost per mile',
  },
  {
    tier: 'P2',
    name: 'Emulin5 · NZ Fulvic · Core Immunity',
    why: 'Niche enroll paths and secondary conversations—not the always-on hero.',
    trend: 'Blood sugar · minerals · immune',
  },
]

const PHASES = [
  {
    title: 'Days 1–14 · Personal proof',
    points: [
      'Primary lane: pHix + VeraCell (default).',
      'Use the product; journal habits only—no disease claims.',
      'Hit 50 QV so you are active before inviting anyone.',
    ],
  },
  {
    title: 'Days 15–45 · Customer engine',
    points: [
      'Target 8–15 retail/preferred customers, not 8–15 ISRs.',
      'Warm market + Snap demos + short video; fuel lane optional with MPG log.',
      'Path: sample → preferred/bottle → add VeraCell or Greens → ISR only if they ask.',
    ],
  },
  {
    title: 'Days 30–90 · Two teams',
    points: [
      'Bronze: 1 active ISR left + 1 active right in the same month.',
      'Sponsor reordering customers, not cold income pitches.',
      'Builder kits for partners who need samples; Starter for testers.',
    ],
  },
]

const TRENDS = [
  {
    title: 'Wellness is the industry core',
    body: 'Health & wellness is roughly a third of direct-selling revenue. Gut, immunity, longevity, and metabolic support are the growth themes—pHix, VeraCell, and greens sit directly on that map.',
  },
  {
    title: 'Snaps beat bottles for sharing',
    body: 'Convenience and sampleable formats win on social and in person. Fold → snap → squeeze is your unfair demo.',
  },
  {
    title: 'Gas pain is still real',
    body: 'U.S. pump prices spiked in spring 2026 and remain well above year-ago levels. X-Caps + a fill-up log turns that anxiety into a measurable offer.',
  },
  {
    title: 'Customers before recruits',
    body: 'Comp plan pays retail bonuses regardless of rank; Fast Start pays on kits weekly. Stable autoship beats headcount.',
  },
]

export default function Strategy({ onOpenAnalyst, onOpenLooking }) {
  return (
    <div className="strategy-page">
      <header className="strategy-hero">
        <p className="strategy-kicker">MarketPlace Global · ISR playbook</p>
        <h1>Build with what&apos;s trending</h1>
        <p className="strategy-lede">
          Lead with pHix + VeraCell (wellness trends), keep X-Caps as a seasonal fuel door, and grow
          customers before teams. Full write-up lives in{' '}
          <code>docs/strategy/mpg-build-strategy.md</code>.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#priorities">
            Product priorities
          </a>
          <button type="button" className="btn btn-ghost" onClick={onOpenLooking}>
            Find people looking
          </button>
          <button type="button" className="btn btn-ghost" onClick={onOpenAnalyst}>
            Open MPG Analyst
          </button>
        </div>
      </header>

      <section className="section" id="trends">
        <div className="section-head">
          <h2>What&apos;s trending</h2>
          <p>Market signals that match the MPG catalog right now.</p>
        </div>
        <div className="trend-grid">
          {TRENDS.map((item) => (
            <article key={item.title} className="trend-item">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="priorities">
        <div className="section-head">
          <h2>Product priority matrix</h2>
          <p>Depth on P0 beats dumping the whole catalog.</p>
        </div>
        <div className="priority-list">
          {PRIORITIES.map((item) => (
            <article key={item.name} className="priority-row">
              <span className={`tier tier-${item.tier.toLowerCase()}`}>{item.tier}</span>
              <div>
                <h3>{item.name}</h3>
                <p>{item.why}</p>
                <span className="trend-tag">{item.trend}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="plan">
        <div className="section-head">
          <h2>90-day build</h2>
          <p>Retail customers on autoship first. Two-team structure second.</p>
        </div>
        <div className="phase-grid">
          {PHASES.map((phase) => (
            <article key={phase.title} className="phase-card">
              <h3>{phase.title}</h3>
              <ul>
                {phase.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="kits">
        <div className="section-head">
          <h2>Featured kits</h2>
          <p>Company-featured enrollment paths (pricing from public site; confirm at checkout).</p>
        </div>
        <div className="kit-strip">
          <div className="kit">
            <span className="kit-name">pHix + VeraCell Starter</span>
            <span className="kit-price">~$249.90</span>
            <span className="kit-note">1 bottle · 6 Snaps · 1 VeraCell · Fast Start unlock</span>
          </div>
          <div className="kit">
            <span className="kit-name">pHix + VeraCell Builder</span>
            <span className="kit-price">~$579.90</span>
            <span className="kit-note">3× inventory for partners who will sample</span>
          </div>
          <div className="kit">
            <span className="kit-name">pHix Builder</span>
            <span className="kit-price">~$229.90</span>
            <span className="kit-note">Snap-heavy for demo-first prospecting</span>
          </div>
        </div>
      </section>

      <p className="strategy-disclaimer">
        Not income advice. Follow MarketPlace Global Policies &amp; Procedures and income disclaimer.
        Supplement statements are not FDA evaluated and products are not intended to diagnose, treat,
        cure, or prevent disease.
      </p>
    </div>
  )
}
