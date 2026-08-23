import { useEffect, useState } from 'react'
import './Looking.css'
import {
  HUNT_LANES,
  LANE_OPTIONS,
  STATUS_OPTIONS,
  googleUrl,
  loadLeads,
  redditUrl,
  saveLeads,
  youtubeUrl,
} from './looking'

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

const emptyForm = {
  name: '',
  where: '',
  query: '',
  lane: 'phix',
  status: 'new',
  notes: '',
  date: todayISO(),
}

export default function Looking() {
  const [leads, setLeads] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [hydrated, setHydrated] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setLeads(loadLeads())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) saveLeads(leads)
  }, [leads, hydrated])

  function updateForm(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleAdd(event) {
    event.preventDefault()
    setError('')
    if (!form.name.trim()) {
      setError('Add a name, handle, or thread title.')
      return
    }
    if (!form.where.trim()) {
      setError('Where did you find them? (Google, Reddit, FB, warm…)')
      return
    }
    setLeads((prev) => [
      {
        id: uid(),
        name: form.name.trim(),
        where: form.where.trim(),
        query: form.query.trim(),
        lane: form.lane,
        status: form.status,
        notes: form.notes.trim(),
        date: form.date || todayISO(),
      },
      ...prev,
    ])
    setForm({ ...emptyForm, date: todayISO() })
  }

  function updateLead(id, field, value) {
    setLeads((prev) => prev.map((lead) => (lead.id === id ? { ...lead, [field]: value } : lead)))
  }

  function removeLead(id) {
    setLeads((prev) => prev.filter((lead) => lead.id !== id))
  }

  const openCount = leads.filter((l) => l.status !== 'closed' && l.status !== 'customer').length
  const customerCount = leads.filter((l) => l.status === 'customer').length

  return (
    <div className="looking-page">
      <header className="looking-hero">
        <p className="strategy-kicker">Inbound · people already searching</p>
        <h1>Find people looking for us</h1>
        <p className="strategy-lede">
          Run brand + problem searches, reply with product (not hype), and log every real conversation.
          Full map: <code>docs/strategy/people-looking-for-us.md</code>.
        </p>
        <p className="looking-store">
          Your site:{' '}
          <a href="https://marketplaceglobal.com/easympg" target="_blank" rel="noreferrer">
            marketplaceglobal.com/easympg
          </a>
        </p>
        <div className="looking-stats">
          <div>
            <span className="looking-stat-value">{leads.length}</span>
            <span className="looking-stat-label">Logged</span>
          </div>
          <div>
            <span className="looking-stat-value">{openCount}</span>
            <span className="looking-stat-label">Open</span>
          </div>
          <div>
            <span className="looking-stat-value">{customerCount}</span>
            <span className="looking-stat-label">Customers</span>
          </div>
        </div>
      </header>

      <section className="section" id="hunt">
        <div className="section-head">
          <h2>Hunt board</h2>
          <p>Open Google (past month), Reddit, or YouTube for each query. ~20 minutes / day.</p>
        </div>
        <div className="hunt-lanes">
          {HUNT_LANES.map((lane) => (
            <article key={lane.id} className="hunt-lane">
              <h3>{lane.title}</h3>
              <p>{lane.blurb}</p>
              <ul className="hunt-queries">
                {lane.queries.map((item) => (
                  <li key={item.q}>
                    <span className="hunt-query-label">{item.label}</span>
                    <span className="hunt-links">
                      <a href={googleUrl(item.q)} target="_blank" rel="noreferrer">
                        Google
                      </a>
                      <a href={redditUrl(item.q)} target="_blank" rel="noreferrer">
                        Reddit
                      </a>
                      <a href={youtubeUrl(item.q)} target="_blank" rel="noreferrer">
                        YouTube
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="scripts">
        <div className="section-head">
          <h2>Reply frames</h2>
          <p>Helpful, transparent ISR. No disease claims. No income screenshots.</p>
        </div>
        <div className="script-grid">
          <blockquote>
            <strong>Product</strong>
            <p>
              “I’ve been using [pHix Snaps / VeraCell / X-Caps] through MarketPlace Global. Happy to
              share how I use it and a customer link if you want to try it — not medical advice,
              results vary.”
            </p>
          </blockquote>
          <blockquote>
            <strong>Fuel</strong>
            <p>
              “I’m logging fill-ups tank-by-tank so the mileage talk stays numbers-based. If you want,
              I can share the X-Caps path I use and a simple log.”
            </p>
          </blockquote>
          <blockquote>
            <strong>Opportunity (only if they ask)</strong>
            <p>
              “Wholesale + sharing is optional. Most people start as customers. If you want the
              business side, here’s the official overview + income disclaimer.”
            </p>
          </blockquote>
        </div>
      </section>

      <section className="section" id="log-people">
        <div className="section-head">
          <h2>People log</h2>
          <p>Stored on this device only. Capture who you found and move them toward customer.</p>
        </div>

        <form className="panel looking-form" onSubmit={handleAdd}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="lead-name">Name / handle / thread</label>
              <input
                id="lead-name"
                value={form.name}
                onChange={(e) => updateForm('name', e.target.value)}
                placeholder="@handle or “FB group thread”"
              />
            </div>
            <div className="field">
              <label htmlFor="lead-where">Where found</label>
              <input
                id="lead-where"
                value={form.where}
                onChange={(e) => updateForm('where', e.target.value)}
                placeholder="Reddit, Google, warm DM…"
              />
            </div>
          </div>
          <div className="field-row-3 looking-form-grid">
            <div className="field">
              <label htmlFor="lead-query">Search / topic</label>
              <input
                id="lead-query"
                value={form.query}
                onChange={(e) => updateForm('query', e.target.value)}
                placeholder="pHix snaps"
              />
            </div>
            <div className="field">
              <label htmlFor="lead-lane">Lane</label>
              <select
                id="lead-lane"
                value={form.lane}
                onChange={(e) => updateForm('lane', e.target.value)}
              >
                {LANE_OPTIONS.map((lane) => (
                  <option key={lane} value={lane}>
                    {lane}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="lead-date">Date</label>
              <input
                id="lead-date"
                type="date"
                value={form.date}
                onChange={(e) => updateForm('date', e.target.value)}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="lead-notes">Notes</label>
            <input
              id="lead-notes"
              value={form.notes}
              onChange={(e) => updateForm('notes', e.target.value)}
              placeholder="Asked where to buy / wants sample…"
            />
          </div>
          {error ? <p className="field-error">{error}</p> : null}
          <button type="submit" className="btn btn-primary">
            Log person
          </button>
        </form>

        {leads.length === 0 ? (
          <p className="empty-log">No people logged yet. Run a hunt above, then capture the first reply.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Who</th>
                  <th>Where</th>
                  <th>Lane</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td>{lead.date}</td>
                    <td>
                      <strong>{lead.name}</strong>
                      {lead.query ? <div className="lead-query">{lead.query}</div> : null}
                    </td>
                    <td>{lead.where}</td>
                    <td>
                      <select
                        aria-label={`Lane for ${lead.name}`}
                        value={lead.lane}
                        onChange={(e) => updateLead(lead.id, 'lane', e.target.value)}
                      >
                        {LANE_OPTIONS.map((lane) => (
                          <option key={lane} value={lane}>
                            {lane}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        aria-label={`Status for ${lead.name}`}
                        value={lead.status}
                        onChange={(e) => updateLead(lead.id, 'status', e.target.value)}
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>{lead.notes || '—'}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => removeLead(lead.id)}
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

      <p className="strategy-disclaimer">
        Not income advice. Follow MarketPlace Global Policies &amp; Procedures. Be transparent you are
        an ISR. Supplement statements are not FDA evaluated.
      </p>
    </div>
  )
}
