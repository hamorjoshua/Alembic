import { cups, letters, palette } from './vessels.ts'
import { sprite } from './icons.ts'
import { axes, names, reactions, values } from './catalog.ts'
import { brew, type State, type Scenario } from './rules.ts'
import { between, box, button, cap, option, signed, small, table } from './ui.ts'

export const labels = {
  journal: 'Notebook',
  reference: 'Reactions',
  win: 'A perfect pair',
  unitSuffix: ' per try',
}
export const progress = (s: State) => 'Try ' + (s.first ? 2 : 1) + ' · Drop ' + s.t + ' / 6'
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

export function board(s: State, target?: number) {
  const j = s.drops.length % 2,
    { cups: now } = brew(s.c, s.drops)
  const ingredients = s.c.ids
    .map((k) => {
      const used = s.drops.indexOf(k),
        v = values[k - 1]!
      const first = reactions.find(([i, t]) => now[j]![i]! + v[i]! >= t)
      const spark = first ? '→ ' + 'AB'[1 - j] + ' +1 ' + axes[first[0]] : 'No spark'
      const bits = box(
        v
          .map((n, i) =>
            n
              ? `<span style="color:${palette[i]}"><span aria-hidden="true">${letters[i]}+</span><span class="sr">${axes[i]} plus </span>${n}</span>`
              : '',
          )
          .join(''),
        'additions',
      )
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
    box(cups(s), 'position') +
    box(
      between(cap('Add to ' + 'AB'[j]), small('Current / target · ✦ Spark')) +
        box(
          ingredients +
            box(
              axes
                .map(
                  (a, i) =>
                    '<span><b style="color:' + palette[i] + '">' + letters[i] + '</b> ' + a + '</span>',
                )
                .join(''),
              'shelf-key',
            ),
          'grid shelf',
        ) +
        (s.first
          ? box(cap('First recipe · A then B') + small(s.first.map((k) => names[k - 1]).join(' · ')), 'card')
          : ''),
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
  return { reason, details: comparison(s) }
}
function comparison(s: State) {
  return box(cups(s, true) + small('Current / target · + excess · − short · ✓ matched'), 'comparison')
}

export function intermission(s: State) {
  if (!s.first) throw new Error('No first pair')
  const pair = { ...s, drops: s.first }
  const last = brew(s.c, s.first).log.at(-1)!
  const spark = last.axis < 0 ? 'No spark' : 'Sent +1 ' + axes[last.axis] + ' to A'
  return (
    box(
      cap('Try 1 · Pair missed') +
        '<h2>Compare your mixtures</h2>' +
        small(names[last.id - 1] + ' · ' + last.fires.length + ' rules · ' + spark),
      'review-pair',
    ) +
    comparison(pair) +
    button('history', 'Study last drop', '', 'full') +
    button('second', 'Begin try 2 →', '', 'primary full') +
    small('Your final try uses the same shelf and targets. The first recipe stays in Notebook.')
  )
}

export function history(c: Scenario, path: number[]) {
  function show(drops: number[], k: number) {
    const { log, cups } = brew(c, drops)
    const recipe = drops.map((id) => names[id - 1]).join(' · ')
    const traces = log
      .map(({ id, i, axis, raw, fires, receiver }, n) => {
        const prior = brew(c, drops.slice(0, n)).cups
        let current = prior[i]!
        const row = (text: string, values: number[], highlight = true) => {
          const cells = values
            .map(
              (val, j) =>
                '<td' + (highlight && val !== current[j] ? ' class="changed"' : '') + '>' + val + '</td>',
            )
            .join('')
          current = values
          return '<tr><th scope="row">' + text + '</th>' + cells + '</tr>'
        }
        const chain =
          row('Before', current, false) +
          row('Added', raw) +
          fires.map((f) => row('Rule ' + f.n, f.v)).join('') +
          row('Target ' + 'AB'[i], c.goals[i]!, false)
        const spark =
          axis < 0
            ? 'No spark'
            : 'Sent +1 ' +
              axes[axis] +
              ' to ' +
              'AB'[1 - i] +
              ' · ' +
              prior[1 - i]![axis] +
              ' → ' +
              receiver[axis]
        return box(
          sprite(id - 1) +
            cap('Drop ' + (n + 1) + ' · ' + 'AB'[i]) +
            '<h3>' +
            names[id - 1] +
            '</h3><table class="reaction"><thead><tr><th>Stage</th>' +
            axes.map((a, j) => '<th scope="col" aria-label="' + a + '">' + letters[j] + '</th>').join('') +
            '</tr></thead><tbody>' +
            chain +
            '</tbody></table>' +
            small(spark),
          'card',
        )
      })
      .reverse()
      .join('')
    const summaries = cups
      .map((values, i) =>
        small(
          'AB'[i] + ' · ' + values.map((v, j) => letters[j]! + ' ' + v + '/' + c.goals[i]![j]).join(' · '),
        ),
      )
      .join('')
    return '<h3>Try ' + k + ' · Latest first</h3>' + small(recipe) + summaries + traces
  }
  return box(key, 'axis-key') + (path.length > 6 ? show(path.slice(6), 2) : '') + show(path.slice(0, 6), 1)
}
