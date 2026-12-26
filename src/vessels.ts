import { axes, names } from './catalog.ts'
import { sprite } from './icons.ts'
import { brew, type State } from './rules.ts'
import { box, cap, signed, small } from './ui.ts'

export const letters = 'HBMOR'
export const palette = ['#a22f31', '#8a5909', '#0a7152', '#295d9d', '#854992']

// The starter is already in the glass. Volume counts drops, independent of the five readings.
function flask(j: number, n: number) {
  const y = 81 - n * 15
  const glass = j
    ? 'M39 8V28C39 42 20 55 14 77Q8 101 50 101Q92 101 86 77C80 55 61 42 61 28V8Z'
    : 'M39 8V29C-4 43 4 101 50 101S104 43 61 29V8Z'
  const light = j ? '#d8fd66' : '#ffe479'
  const dark = j ? '#278464' : '#d15b1a'
  return `<svg class="flask" viewBox="0 0 100 108" aria-hidden="true">
    <defs>
      <clipPath id="glass${j}"><path d="${glass}"/></clipPath>
      <linearGradient id="brew${j}" x2="0" y2="1">
        <stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="101" rx="43" ry="5" fill="#001910" opacity=".55"/>
    <path d="${glass}" fill="#19473f" stroke="#fae7b3" stroke-width="3"/>
    <g clip-path="url(#glass${j})">
      <path d="M5 ${y} q22 -6 45 0t45 0V104H5Z" fill="url(#brew${j})" stroke="${light}" stroke-width="2"/>
      <path d="M43 13V30M45 38Q18 64 24 83" fill="none" stroke="white" opacity=".42" stroke-linecap="round" stroke-width="5"/>
      <path d="M63 45Q85 70 76 86" fill="none" stroke="#ffefbd" opacity=".6" stroke-width="2"/>
      <g fill="${light}" opacity=".85"><circle cx="35" cy="${y - 5}" r="3"/><circle cx="59" cy="${y - 11}" r="2"/><circle cx="66" cy="${y + 7}" r="3"/></g>
    </g>
    <g fill="#ae692e" stroke="#ffdb86" stroke-width="2">
      <rect x="34" y="4" width="32" height="7" rx="3"/>
      <rect x="36" y="22" width="28" height="5" rx="2"/>
      <circle cx="50" cy="66" r="17" fill="#133b32"/>
    </g>
    <text x="50" y="74" text-anchor="middle" font-family="Title,serif" fill="#fff4cb" font-size="23">${'AB'[j]}</text>
  </svg>`
}

type Drop = ReturnType<typeof brew>['log'][number]

function bridge(last?: Drop) {
  const axis = last?.axis ?? -1
  const spark = axis < 0 ? 'No spark' : '+1 ' + axes[axis]
  const chain = last ? last.fires.length + (last.fires.length === 1 ? ' rule' : ' rules') : ''
  return box(
    `<svg viewBox="0 0 200 32" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 23H55L69 8H131L145 23H200" fill="none" stroke="#9e662f" stroke-width="7"/>
      <path d="M0 22H55L69 7H131L145 22H200" fill="none" stroke="#ffe9a2" stroke-width="2"/>
    </svg>` +
      (last
        ? small(names[last.id - 1] + ' · ' + chain) +
          '<b>' +
          spark +
          '</b>' +
          (axis >= 0
            ? `<span class="spark" aria-hidden="true">${last.i ? 'A ← B' : 'A → B'}</span><span class="sr"> Spark sent to ${'AB'[1 - last.i]}</span>`
            : '')
        : '<b>First reaction</b><span class="spark">✦</span>' + small('Sends one spark')),
    'bridge',
  )
}

function sockets(drops: number[], active: boolean) {
  return box(
    Array.from({ length: 3 }, (_, i) => {
      const id = drops[i]
      if (id) return `<span class="filled">${sprite(id - 1)}<span class="sr">${names[id - 1]}</span></span>`
      return `<span class="${active && i === drops.length ? 'open' : ''}" aria-hidden="true">${i + 1}</span>`
    }).join(''),
    'sockets',
  )
}

function readings(values: number[], goals: number[], compare: boolean) {
  return box(
    values
      .map((n, i) => {
        const goal = goals[i]!
        const gap = n - goal
        const delta = compare ? `<strong>${gap === 0 ? '✓' : signed(gap)}</strong>` : ''
        const label =
          axes[i] +
          ', ' +
          n +
          ' of ' +
          goal +
          (compare ? (gap === 0 ? ', matched' : ', ' + Math.abs(gap) + (gap > 0 ? ' over' : ' short')) : '')
        return `<span role="img" aria-label="${label}" class="${gap === 0 ? 'matched' : gap > 0 ? 'over' : ''}" style="--axis:${palette[i]}">
      <em>${letters[i]}</em><i class="vial" aria-hidden="true" style="--level:${(100 * n) / 12}%;--target:${(100 * goal) / 12}%"></i>
      <b>${n}</b>/${goal}${delta}</span>`
      })
      .join(''),
    'axes',
  )
}

export function cups(s: State, compare = false) {
  const { cups, log } = brew(s.c, s.drops)
  const pair = cups.map((v, j) => {
    const drops = s.drops.filter((_, i) => i % 2 === j)
    const active = !compare && s.status === 'live' && s.drops.length % 2 === j
    return box(
      cap((active ? 'Fill ' : 'Cup ') + 'AB'[j] + ' · ' + drops.length + '/3') +
        flask(j, drops.length) +
        sockets(drops, active) +
        small('Base · ' + names[s.c.base[j]! - 1]) +
        readings(v, s.c.goals[j]!, compare),
      'cup' + (active ? ' active' : ''),
    )
  })
  return box(pair.join('') + bridge(log.at(-1)), 'apparatus')
}
