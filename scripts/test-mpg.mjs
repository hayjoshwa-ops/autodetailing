import {
  analyzeFillUps,
  calcSimpleMpg,
  formatMpg,
  insightCopy,
} from '../src/mpg.js'

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

assert(calcSimpleMpg(320, 10) === 32, 'simple MPG should be miles/gallons')
assert(calcSimpleMpg(0, 10) === null, 'zero miles should be null')
assert(calcSimpleMpg(100, 0) === null, 'zero gallons should be null')
assert(formatMpg(32.456) === '32.5', 'formatMpg rounds to 1 decimal')

const fillUps = [
  { id: '1', date: '2026-01-01', odometer: 10000, gallons: 10, pricePerGallon: 3, notes: '' },
  { id: '2', date: '2026-01-10', odometer: 10300, gallons: 10, pricePerGallon: 3, notes: '' },
  { id: '3', date: '2026-01-20', odometer: 10660, gallons: 10, pricePerGallon: 3.5, notes: 'highway' },
]

const stats = analyzeFillUps(fillUps)
assert(stats.withMpg.length === 2, 'first fill-up has no prior tank MPG')
assert(Math.abs(stats.withMpg[0].mpg - 30) < 0.001, 'second tank should be 30 mpg')
assert(Math.abs(stats.withMpg[1].mpg - 36) < 0.001, 'third tank should be 36 mpg')
assert(Math.abs(stats.avgMpg - 33) < 0.001, 'average of 30 and 36 is 33')
assert(stats.totalMiles === 660, 'total miles across tanks')
assert(stats.trend?.direction === 'up', 'newer tanks better than older')
assert(insightCopy(stats).includes('33.0'), 'insight mentions average')

const empty = analyzeFillUps([])
assert(empty.avgMpg === null, 'empty log has no average')
assert(insightCopy(empty).includes('two fill-ups'), 'empty insight guides user')

console.log('All MPG Analyst tests passed.')
