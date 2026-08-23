import { useEffect, useId, useState } from 'react'
import './App.css'
import Looking from './Looking.jsx'
import Strategy from './Strategy.jsx'
import {
  analyzeFillUps,
  calcSimpleMpg,
  formatMoney,
  formatMpg,
  formatNumber,
  insightCopy,
  loadFillUps,
  saveFillUps,
} from './mpg'

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function MpgChart({ points }) {
  const gradId = useId().replace(/:/g, '')
  if (!points.length) {
    return <p className="chart-empty">Chart appears after two or more MPG readings.</p>
  }

  const width = 640
  const height = 180
  const padX = 12
  const padY = 18
  const values = points.map((p) => p.mpg)
  const min = Math.min(...values) * 0.92
  const max = Math.max(...values) * 1.05
  const span = Math.max(max - min, 0.5)

  const coords = points.map((p, i) => {
    const x = padX + (i / Math.max(points.length - 1, 1)) * (width - padX * 2)
    const y = height - padY - ((p.mpg - min) / span) * (height - padY * 2)
    return { x, y }
  })

  const line = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ')
  const area = `${line} L ${coords[coords.length - 1].x.toFixed(1)} ${(height - padY).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(height - padY).toFixed(1)} Z`

  return (
    <div className="chart-wrap" aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(77,184,255,0.35)" />
            <stop offset="100%" stopColor="rgba(77,184,255,0)" />
          </linearGradient>
        </defs>
        <path className="chart-area" d={area} style={{ fill: `url(#${gradId})` }} />
        <path className="chart-line" d={line} />
      </svg>
    </div>
  )
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice">
        <ellipse className="hero-glow" cx="620" cy="160" rx="220" ry="120" />
        <path
          className="hero-road"
          d="M40 320 C160 280, 240 220, 340 240 S520 320, 620 250 S740 140, 780 120"
        />
        <circle cx="620" cy="250" r="5" fill="#7ad0ff" />
        <circle cx="340" cy="240" r="4" fill="#4db8ff" opacity="0.8" />
      </svg>
    </div>
  )
}

export default function App() {
  const [view, setView] = useState('strategy')
  const [miles, setMiles] = useState('')
  const [gallons, setGallons] = useState('')
  const [fillUps, setFillUps] = useState([])
  const [form, setForm] = useState({
    date: todayISO(),
    odometer: '',
    gallons: '',
    pricePerGallon: '',
    notes: '',
  })
  const [formError, setFormError] = useState('')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setFillUps(loadFillUps())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) saveFillUps(fillUps)
  }, [fillUps, hydrated])

  const quickMpg = calcSimpleMpg(miles, gallons)
  const stats = analyzeFillUps(fillUps)
  const chartPoints = stats.withMpg.map((e) => ({ mpg: e.mpg, date: e.date }))

  function updateForm(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleAddFillUp(event) {
    event.preventDefault()
    setFormError('')

    const odometer = Number(form.odometer)
    const gals = Number(form.gallons)
    const ppg = form.pricePerGallon === '' ? NaN : Number(form.pricePerGallon)

    if (!form.date) {
      setFormError('Pick a fill-up date.')
      return
    }
    if (!Number.isFinite(odometer) || odometer <= 0) {
      setFormError('Enter a valid odometer reading.')
      return
    }
    if (!Number.isFinite(gals) || gals <= 0) {
      setFormError('Enter gallons filled (greater than zero).')
      return
    }
    if (form.pricePerGallon !== '' && (!Number.isFinite(ppg) || ppg < 0)) {
      setFormError('Price per gallon must be zero or greater.')
      return
    }

    const highest = fillUps.reduce((max, e) => Math.max(max, e.odometer), 0)
    if (fillUps.length > 0 && odometer < highest) {
      setFormError(`Odometer should be at least ${formatNumber(highest)} (your latest reading).`)
      return
    }

    const entry = {
      id: uid(),
      date: form.date,
      odometer,
      gallons: gals,
      pricePerGallon: Number.isFinite(ppg) ? ppg : null,
      notes: form.notes.trim(),
    }

    setFillUps((prev) => [...prev, entry])
    setForm((prev) => ({
      ...prev,
      odometer: '',
      gallons: '',
      pricePerGallon: '',
      notes: '',
      date: todayISO(),
    }))
  }

  function removeFillUp(id) {
    setFillUps((prev) => prev.filter((e) => e.id !== id))
  }

  function clearAll() {
    if (fillUps.length === 0) return
    if (window.confirm('Clear all fill-up history on this device?')) {
      setFillUps([])
    }
  }

  const trendClass =
    stats.trend?.direction === 'up' ? 'good' : stats.trend?.direction === 'down' ? 'bad' : ''

  return (
    <div className="shell">
      <header className="topbar">
        <a
          className="brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            setView('strategy')
          }}
        >
          <span className="brand-name">MarketPlace Global</span>
          <span className="brand-sub">ISR Tools · Strategy · Looking · MPG</span>
        </a>
        <nav className="top-nav" aria-label="Primary">
          <button
            type="button"
            className={`nav-link ${view === 'strategy' ? 'active' : ''}`}
            onClick={() => setView('strategy')}
          >
            Strategy
          </button>
          <button
            type="button"
            className={`nav-link ${view === 'looking' ? 'active' : ''}`}
            onClick={() => setView('looking')}
          >
            Looking
          </button>
          <button
            type="button"
            className={`nav-link ${view === 'analyst' ? 'active' : ''}`}
            onClick={() => setView('analyst')}
          >
            MPG Analyst
          </button>
        </nav>
      </header>

      {view === 'strategy' ? (
        <Strategy
          onOpenAnalyst={() => setView('analyst')}
          onOpenLooking={() => setView('looking')}
        />
      ) : null}

      {view === 'looking' ? <Looking /> : null}

      {view === 'analyst' ? (
        <>
      <section className="hero" id="top">
        <HeroVisual />
        <div className="hero-content">
          <h1>MPG Analyst</h1>
          <p>
            Log fill-ups for X-Caps demos—tank-by-tank efficiency and what every mile costs at the pump.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#calculator">
              Quick calc
            </a>
            <a className="btn btn-ghost" href="#log">
              Log a fill-up
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="calculator">
        <div className="section-head">
          <h2>Quick calculator</h2>
          <p>Miles driven divided by gallons used — instant MPG without saving a log entry.</p>
        </div>
        <div className="calc-grid">
          <div className="panel">
            <div className="field-row">
              <div className="field">
                <label htmlFor="miles">Miles driven</label>
                <input
                  id="miles"
                  inputMode="decimal"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="320"
                  value={miles}
                  onChange={(e) => setMiles(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="gallons">Gallons used</label>
                <input
                  id="gallons"
                  inputMode="decimal"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="12.4"
                  value={gallons}
                  onChange={(e) => setGallons(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="panel result-block">
            <span className="result-label">Estimated MPG</span>
            <span className="result-value">{formatMpg(quickMpg)}</span>
            <span className="result-hint">
              {quickMpg == null ? 'Enter miles and gallons to calculate' : 'miles per gallon'}
            </span>
          </div>
        </div>
      </section>

      <section className="section" id="insights">
        <div className="section-head">
          <h2>Fleet snapshot</h2>
          <p>Averages and spend roll up from your fill-up history stored on this device.</p>
        </div>
        <div className="stats-strip">
          <div className="stat">
            <span className="stat-label">Avg MPG</span>
            <span className={`stat-value ${trendClass}`}>{formatMpg(stats.avgMpg)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Cost / mile</span>
            <span className="stat-value">{formatMoney(stats.avgCostPerMile)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Fuel spend</span>
            <span className="stat-value">{formatMoney(stats.totalSpend || null)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Miles tracked</span>
            <span className="stat-value">{formatNumber(stats.totalMiles || null)}</span>
          </div>
        </div>
        <p className="insight">{insightCopy(stats)}</p>
        <MpgChart points={chartPoints} />
      </section>

      <section className="section" id="log">
        <div className="section-head">
          <h2>Fill-up log</h2>
          <p>
            Record odometer and gallons at each fill. MPG is calculated from the distance since your
            previous entry.
          </p>
        </div>

        <form className="panel log-form" onSubmit={handleAddFillUp}>
          <div className="log-form field-row-3">
            <div className="field">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => updateForm('date', e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="odometer">Odometer (mi)</label>
              <input
                id="odometer"
                inputMode="decimal"
                type="number"
                min="0"
                step="any"
                placeholder="48210"
                value={form.odometer}
                onChange={(e) => updateForm('odometer', e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="fill-gallons">Gallons</label>
              <input
                id="fill-gallons"
                inputMode="decimal"
                type="number"
                min="0"
                step="any"
                placeholder="13.2"
                value={form.gallons}
                onChange={(e) => updateForm('gallons', e.target.value)}
                required
              />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="ppg">Price / gallon (optional)</label>
              <input
                id="ppg"
                inputMode="decimal"
                type="number"
                min="0"
                step="0.001"
                placeholder="3.459"
                value={form.pricePerGallon}
                onChange={(e) => updateForm('pricePerGallon', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="notes">Notes (optional)</label>
              <input
                id="notes"
                type="text"
                placeholder="Highway trip, AC on…"
                value={form.notes}
                onChange={(e) => updateForm('notes', e.target.value)}
              />
            </div>
          </div>
          {formError ? <p className="field-error">{formError}</p> : null}
          <div className="cta-row">
            <button type="submit" className="btn btn-primary">
              Add fill-up
            </button>
            {fillUps.length > 0 ? (
              <button type="button" className="btn btn-ghost" onClick={clearAll}>
                Clear history
              </button>
            ) : null}
          </div>
        </form>

        {stats.entries.length === 0 ? (
          <p className="empty-log">No fill-ups yet. Add your first reading to start the log.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Odometer</th>
                  <th>Miles</th>
                  <th>Gallons</th>
                  <th>MPG</th>
                  <th>Cost</th>
                  <th>Notes</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {stats.entries.map((entry) => (
                  <tr key={entry.id}>
                    <td>{entry.date}</td>
                    <td className="mono">{formatNumber(entry.odometer)}</td>
                    <td className="mono">{entry.miles != null ? formatNumber(entry.miles) : '—'}</td>
                    <td className="mono">{formatNumber(entry.gallons, 2)}</td>
                    <td>
                      <span className="mpg-pill">{formatMpg(entry.mpg)}</span>
                    </td>
                    <td className="mono">{formatMoney(entry.totalCost)}</td>
                    <td>{entry.notes || '—'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => removeFillUp(entry.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer className="footer">
        <span>MarketPlace Global · X-Caps fill-up log</span>
        <button type="button" className="nav-link" onClick={() => setView('strategy')}>
          Back to strategy
        </button>
      </footer>
        </>
      ) : null}
    </div>
  )
}
