import { reactions, values } from './catalog.ts'

export type Action = number
export interface Scenario {
  ids: number[]
  base: number[]
  goals: number[][]
}
export interface State {
  c: Scenario
  status: 'live' | 'won' | 'lost'
  t: number
  first: number[] | null
  drops: number[]
}
export function initial(c: Scenario): State {
  return { c, status: 'live', t: 1, first: null, drops: [] }
}
export function legal(s: State): number[] {
  return s.status === 'live' ? s.c.ids.filter((k) => !s.drops.includes(k)) : []
}

const add = (a: number[], b: number[]) => a.map((v, i) => Math.max(0, Math.min(12, v + b[i]!)))
function react(v: number[], id: number) {
  const raw = add(v, values[id - 1]!)
  const fires: { n: number; v: number[] }[] = []
  let axis = -1
  v = raw
  reactions.forEach(([i, threshold, delta], n) => {
    if (v[i]! < threshold) return
    if (axis === -1) axis = i
    v = add(v, delta)
    fires.push({ n: n + 1, v })
  })
  return { id, raw, v, fires, axis }
}

export function brew(c: Scenario, drops: number[]) {
  const cups = c.base.map((id) => react([0, 0, 0, 0, 0], id).v)
  const log = drops.map((id, n) => {
    const i = n % 2
    const reaction = react(cups[i]!, id)
    cups[i] = reaction.v
    // Only the first trigger crosses over. Even a full cup receives the spark,
    // but only a later ingredient can start its next reaction pass.
    if (reaction.axis !== -1)
      cups[1 - i] = cups[1 - i]!.map((v, j) => Math.min(12, v + Number(j === reaction.axis)))
    return { ...reaction, i, receiver: cups[1 - i]! }
  })
  return { cups, log }
}

export function apply(s: State, k: Action): State {
  if (!legal(s).includes(k)) throw new Error('Ingredient unavailable')
  const drops = s.drops.concat(k)
  if (drops.length < 6) return { ...s, drops, t: s.t + 1 }
  const done = brew(s.c, drops).cups.every((cup, i) => cup.every((v, j) => v === s.c.goals[i]![j]))
  if (done || s.first) return { ...s, drops, status: done ? 'won' : 'lost' }
  return { ...s, t: 1, first: drops, drops: [] }
}
