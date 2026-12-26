import { sprite } from './icons.ts'
import { axes, names, reactions, values } from './catalog.ts'
import { brew, type State, type Scenario } from './rules.ts'
import { between, box, cap, option, signed, small, table } from './ui.ts'

export const labels = {
  journal: 'Notebook',
  reference: 'Reactions',
  win: 'A perfect pair',
  unitSuffix: ' per try',
}
export const progress = (s: State) => 'Try ' + (s.first ? 2 : 1) + ' · Drop ' + s.t + ' / 6'
const letters = 'HBMOR'
const palette = ['#a22f31', '#8a5909', '#0a7152', '#295d9d', '#854992']
const key = axes.map((v, i) => letters[i] + ' ' + v).join(' · ')
function chemistry() {
  return (
    '<p>' +
    key +
    '</p>' +
    table(
      ['Rule', 'At least', 'Change'],
      reactions.map(([i, t, d], n) => [
        n + 1,
        axes[i] + ' ' + t,
        d
          .map((v, j) => (v ? letters[j]! + ' ' + signed(v) : ''))
          .filter(Boolean)
          .join(' · '),
      ]),
    )
  )
}
export const extraRules = '<h3>Reaction table</h3>' + chemistry()
export function reference(_s: State, _path: number[]) {
  return (
    '<p>Apply each rule once in order. The first trigger sends a spark after the chain ends.</p>' +
    chemistry() +
    '<h3>Drop order</h3><p>A, B, A, B, A, B. The receiving vessel reacts only when you next add an ingredient to it.</p>'
  )
}

function flask(j: number, n: number) {
  const y = 62 - n * 11
  return `<svg class="flask" viewBox="0 0 56 72" aria-hidden="true"><path d="M18 4H38M21 5V25L5 55Q1 65 11 65H45Q55 65 51 55L35 25V5" stroke="currentColor" stroke-width="2" fill="#fffdf0"/><path stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M18 4h20"/>
 <path d="M${9 + n * 5} ${y}Q26 ${y - 5} ${47 - n * 5} ${y}L48 58Q50 62 44 62H12Q6 62 8 58Z" fill="${j ? '#88c96c' : '#ffb336'}" opacity="${n ? 0.85 : 0}"/>
 <text x="28" y="53" text-anchor="middle" font-family="Title,serif" font-size="19">${'AB'[j]}</text></svg>`
}
function cups(s: State) {
  return brew(s.c, s.drops)
    .cups.map((v, j) => {
      const used = s.drops.filter((_, i) => i % 2 === j).length,
        active = s.status === 'live' && s.drops.length % 2 === j
      const nums = v
        .map((n, i) => {
          const goal = s.c.goals[j]![i]!
          return `<span class="${n === goal ? 'matched' : n > goal ? 'over' : ''}"><em style="color:${palette[i]}">${letters[i]}</em><b>${n}</b>/${goal}</span>`
        })
        .join('')
      return box(
        flask(j, used) +
          box(
            between(
              cap((active ? 'Fill ' : 'Cup ') + 'AB'[j] + ' · ' + used + '/3'),
              small('Base · ' + names[s.c.base[j]! - 1]),
            ) + box(nums, 'axes'),
            'mix',
          ),
        'cup' + (active ? ' active' : ''),
      )
    })
    .join('')
}
export function board(s: State, target?: number) {
  const j = s.drops.length % 2,
    { cups: now, log } = brew(s.c, s.drops)
  const last = log.at(-1)
  const note = last
    ? names[last.id - 1] + ' · ' + (last.axis < 0 ? 'No spark' : 'Sent +1 ' + axes[last.axis] + ' to ' + 'AB'[j])
    : s.first
      ? 'First pair missed. Check Notebook before your final try.'
      : 'Read current / target. A spark can change a filled cup.'
  const ingredients = s.c.ids
    .map((k) => {
      const used = s.drops.indexOf(k),
        v = values[k - 1]!
      const first = reactions.find(([i, t]) => now[j]![i]! + v[i]! >= t)
      const spark = first ? '→ ' + 'AB'[1 - j] + ' +1 ' + axes[first[0]] : 'No spark'
      const bits = box(v.map((n, i) => `<span style="color:${palette[i]}">${n}</span>`).join(''), 'axes')
      return option(
        k,
        sprite(k - 1) +
          '<strong>' +
          names[k - 1] +
          '</strong>' +
          bits +
          small(used >= 0 ? 'Used in ' + 'AB'[used % 2] : spark),
        target,
        used >= 0,
        'ingredient',
      )
    })
    .join('')
  return (
    box(cups(s) + box(note, 'callout'), 'position') +
    box(
      between(cap('Choose for ' + 'AB'[j]), small('H · B · M · O · R')) + box(ingredients, 'grid') + small(key),
      'choices',
    )
  )
}
export function result(s: State) {
  const reason =
    s.status === 'won'
      ? 'Both mixtures match after ' + (s.first ? 'two tries.' : 'one try.')
      : s.first
        ? 'Two tries used. Compare the final sparks in the notebook.'
        : 'The pair missed. Undo a drop and try a different exchange.'
  return { reason, details: cups(s) }
}
export function history(c: Scenario, path: number[]) {
  const show = (drops: number[], k: number) =>
    '<h3>Try ' +
    k +
    '</h3>' +
    brew(c, drops)
      .log.map(({ id, i, v, axis, raw, fires, receiver }, n) =>
        box(
          cap('Drop ' + (n + 1) + ' · ' + 'AB'[i]) +
            sprite(id - 1) +
            '<h3>' +
            names[id - 1] +
            '</h3>' +
            small('After addition　' + raw.join(' / ')) +
            fires.map((f) => small('Rule ' + f.n + '　' + f.v.join(' / '))).join('') +
            small('Cup ' + 'AB'[i] + '　' + v.join(' / ')) +
            small(
              axis < 0
                ? 'No spark'
                : 'Sent +1 ' + axes[axis] + ' to ' + 'AB'[1 - i] + '　' + receiver.join(' / '),
            ),
        ),
      )
      .join('')
  return (
    '<p>' +
    axes.join(' / ') +
    '</p>' +
    (path.length > 6 ? show(path.slice(6), 2) : '') +
    show(path.slice(0, 6), 1)
  )
}
