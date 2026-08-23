const STORAGE_KEY = 'mpg-analyst-fillups-v1'

export function loadFillUps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveFillUps(fillUps) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fillUps))
}

export function calcSimpleMpg(miles, gallons) {
  const m = Number(miles)
  const g = Number(gallons)
  if (!Number.isFinite(m) || !Number.isFinite(g) || m <= 0 || g <= 0) return null
  return m / g
}

/** Enrich fill-ups sorted by odometer with per-tank MPG and cost metrics */
export function analyzeFillUps(fillUps) {
  const sorted = [...fillUps].sort((a, b) => a.odometer - b.odometer || a.date.localeCompare(b.date))

  const analyzed = sorted.map((entry, index) => {
    const prev = index > 0 ? sorted[index - 1] : null
    const miles = prev ? entry.odometer - prev.odometer : null
    const gallons = Number(entry.gallons)
    const pricePerGallon = Number(entry.pricePerGallon)
    const mpg = miles != null && miles > 0 && gallons > 0 ? miles / gallons : null
    const totalCost =
      Number.isFinite(gallons) && Number.isFinite(pricePerGallon) && gallons > 0 && pricePerGallon >= 0
        ? gallons * pricePerGallon
        : null
    const costPerMile = mpg != null && pricePerGallon >= 0 ? pricePerGallon / mpg : null

    return {
      ...entry,
      miles,
      mpg,
      totalCost,
      costPerMile,
    }
  })

  const withMpg = analyzed.filter((e) => e.mpg != null)
  const avgMpg =
    withMpg.length > 0 ? withMpg.reduce((sum, e) => sum + e.mpg, 0) / withMpg.length : null

  const withCost = analyzed.filter((e) => e.totalCost != null)
  const totalSpend = withCost.reduce((sum, e) => sum + e.totalCost, 0)

  const withCpm = analyzed.filter((e) => e.costPerMile != null)
  const avgCostPerMile =
    withCpm.length > 0 ? withCpm.reduce((sum, e) => sum + e.costPerMile, 0) / withCpm.length : null

  const totalMiles = withMpg.reduce((sum, e) => sum + (e.miles || 0), 0)
  const totalGallons = withMpg.reduce((sum, e) => sum + Number(e.gallons), 0)

  const best = withMpg.reduce((acc, e) => (acc == null || e.mpg > acc.mpg ? e : acc), null)
  const worst = withMpg.reduce((acc, e) => (acc == null || e.mpg < acc.mpg ? e : acc), null)

  let trend = null
  if (withMpg.length >= 2) {
    const half = Math.floor(withMpg.length / 2)
    const older = withMpg.slice(0, half)
    const newer = withMpg.slice(half)
    const olderAvg = older.reduce((s, e) => s + e.mpg, 0) / older.length
    const newerAvg = newer.reduce((s, e) => s + e.mpg, 0) / newer.length
    const delta = newerAvg - olderAvg
    trend = {
      delta,
      direction: delta > 0.3 ? 'up' : delta < -0.3 ? 'down' : 'flat',
      olderAvg,
      newerAvg,
    }
  }

  return {
    entries: analyzed.slice().reverse(),
    chronological: analyzed,
    withMpg,
    avgMpg,
    totalSpend,
    avgCostPerMile,
    totalMiles,
    totalGallons,
    best,
    worst,
    trend,
  }
}

export function formatMpg(value) {
  if (value == null || !Number.isFinite(value)) return '—'
  return value.toFixed(1)
}

export function formatMoney(value) {
  if (value == null || !Number.isFinite(value)) return '—'
  return `$${value.toFixed(2)}`
}

export function formatNumber(value, digits = 0) {
  if (value == null || !Number.isFinite(value)) return '—'
  return value.toLocaleString(undefined, {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  })
}

export function insightCopy(stats) {
  if (!stats.withMpg.length) {
    return 'Log at least two fill-ups with rising odometer readings to unlock tank-by-tank MPG.'
  }

  const bits = []
  bits.push(`Your rolling average is ${formatMpg(stats.avgMpg)} mpg across ${stats.withMpg.length} tank${stats.withMpg.length === 1 ? '' : 's'}.`)

  if (stats.trend) {
    if (stats.trend.direction === 'up') {
      bits.push(`Recent tanks are running about ${formatMpg(Math.abs(stats.trend.delta))} mpg better than earlier ones.`)
    } else if (stats.trend.direction === 'down') {
      bits.push(`Recent tanks are about ${formatMpg(Math.abs(stats.trend.delta))} mpg lower — tire pressure, idle time, and short trips often explain the drop.`)
    } else {
      bits.push('Efficiency has been steady fill-up to fill-up.')
    }
  }

  if (stats.avgCostPerMile != null) {
    bits.push(`Fuel is costing roughly ${formatMoney(stats.avgCostPerMile)} per mile.`)
  }

  return bits.join(' ')
}
