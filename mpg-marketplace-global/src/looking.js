const STORAGE_KEY = 'mpg-looking-leads-v1'

export function loadLeads() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveLeads(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
}

export const HUNT_LANES = [
  {
    id: 'brand',
    title: 'Brand hunters',
    blurb: 'Already typing pHix, VeraCell, X-Caps, or MarketPlace Global.',
    queries: [
      { label: 'pHix snaps', q: 'pHix snaps' },
      { label: 'pHix + Marketplace', q: 'pHix Marketplace OR MPG' },
      { label: 'VeraCell MPG', q: 'VeraCell "MarketPlace Global"' },
      { label: 'X-Caps brand', q: '"MPG X-Caps" OR MPGXtreme X-Caps' },
      { label: 'Buy / order MPG', q: '"MarketPlace Global" (buy OR order OR customer)' },
    ],
  },
  {
    id: 'phix',
    title: 'Problem → pHix',
    blurb: 'Want stimulant-free metabolic / visceral-fat style support in a drink.',
    queries: [
      { label: 'Stimulant-free fat burner', q: 'stimulant free fat burner no caffeine' },
      { label: 'Visceral fat supplement', q: 'visceral fat supplement drink' },
      { label: 'Matured hop extract', q: '"matured hop extract" OR "mature hop extract"' },
      { label: 'Cravings no stimulants', q: 'cravings without stimulants supplement' },
    ],
  },
  {
    id: 'veracell',
    title: 'Problem → VeraCell',
    blurb: 'Looking for aloe / cellular / gut-immune daily powders.',
    queries: [
      { label: 'Acemannan aloe', q: 'acemannan aloe powder supplement' },
      { label: 'Cellular aloe support', q: 'cellular communication supplement aloe' },
      { label: 'Gut immune aging powder', q: 'gut immune healthy aging powder' },
    ],
  },
  {
    id: 'xcaps',
    title: 'Problem → X-Caps',
    blurb: 'Hunting fuel economy additives and mileage talk.',
    queries: [
      { label: 'Fuel economy tablet', q: 'fuel economy tablet OR "gas mileage" additive' },
      { label: 'X-Caps mileage', q: '"X-Caps" OR XCaps mileage' },
      { label: 'Save on gas additive', q: 'save money on gas additive EPA' },
    ],
  },
  {
    id: 'opportunity',
    title: 'Opportunity researchers',
    blurb: 'Researching the company — product first; income disclaimer if they ask.',
    queries: [
      { label: 'MPG review', q: '"MarketPlace Global" review OR opportunity' },
      { label: 'MPG Xtreme ISR', q: '"MPG Xtreme" ISR OR compensation' },
    ],
  },
]

export function googleUrl(q) {
  return `https://www.google.com/search?q=${encodeURIComponent(q)}&tbs=qdr:m`
}

export function redditUrl(q) {
  return `https://www.reddit.com/search/?q=${encodeURIComponent(q)}&sort=new`
}

export function youtubeUrl(q) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`
}

export const STATUS_OPTIONS = [
  'new',
  'replied',
  'sample-sent',
  'customer',
  'isr-talk',
  'closed',
]

export const LANE_OPTIONS = ['brand', 'phix', 'veracell', 'xcaps', 'opportunity', 'warm']
