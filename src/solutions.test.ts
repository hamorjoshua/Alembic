import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initial, apply, legal, type Action, type Scenario } from './rules.ts'
import { cases, practice, guide, line, lessons } from './content.ts'

// Edition V witnesses stay out of the browser bundle.
const wins: Action[][] = [
  [13,15,3,9,1,11],
  [7,6,15,10,5,3],
  [1,12,13,7,10,8],
  [15,6,2,14,10,3],
  [13,7,11,8,16,4],
  [5,10,8,2,3,15],
  [1,7,13,10,15,16],
  [9,15,14,12,2,16],
  [6,14,7,10,11,5],
  [10,3,14,7,16,5],
  [5,14,12,16,1,3],
  [16,9,11,5,7,8],
  [14,9,12,1,7,3],
  [16,14,10,8,3,15],
  [4,7,5,6,15,16],
  [4,10,9,16,15,12],
  [16,4,3,8,5,12],
  [13,7,2,3,9,10],
  [2,15,13,5,1,4],
  [7,2,3,10,1,15],
  [13,4,3,7,10,6],
  [16,8,7,15,1,13],
  [6,15,8,2,16,7],
  [1,2,14,3,6,10],
]
const losses: Action[][] = [
  [1,11,15,9,13,7,3,1,15,11,9,13],
  [6,13,15,7,3,10,5,13,10,7,6,15],
  [1,14,13,8,10,12,7,14,1,12,10,8],
  [15,6,10,2,14,1,1,6,15,2,14,10],
  [4,7,12,16,11,13,16,7,12,4,13,8],
  [10,3,2,15,8,13,2,3,5,15,8,13],
  [16,1,7,10,15,11,7,1,10,16,13,11],
  [14,6,2,16,9,15,16,6,12,9,15,14],
  [14,10,7,5,6,15,11,10,7,6,15,5],
  [7,10,5,3,16,6,10,7,14,5,16,3],
  [3,14,1,2,16,12,5,3,2,12,1,14],
  [7,5,8,9,11,16,8,5,7,9,11,16],
  [3,14,12,1,5,7,14,1,3,12,9,7],
  [4,16,8,10,15,14,3,10,8,4,14,15],
  [7,5,6,12,15,4,15,5,12,6,7,4],
  [7,16,10,12,4,15,15,16,12,9,4,7],
  [5,4,6,8,12,16,6,4,16,8,5,12],
  [7,10,2,9,4,13,10,7,13,9,2,4],
  [2,1,13,4,9,5,4,2,1,9,13,15],
  [2,1,10,16,15,7,15,2,1,16,10,7],
  [3,10,4,6,13,7,7,10,6,3,13,4],
  [7,5,15,16,13,8,5,1,16,8,15,13],
  [9,6,2,16,8,15,16,6,8,2,9,7],
  [1,3,6,2,9,10,3,9,14,2,6,10],
]
const finishes: Action[][] = [[15,9],[16,2,1,15]]

function verify(scenario: Scenario, path: Action[], result: 'won' | 'lost') {
  const state = path.reduce(apply, initial(scenario))
  assert.equal(state.status, result)
  assert.deepEqual(legal(state), [])
  assert.throws(() => apply(state, path[0]!))
}

test('all 24 published cases have a legal winning line', () => {
  assert.equal(cases.length, wins.length)
  cases.forEach((c,i) => verify(c, wins[i]!, 'won'))
})

test('the immediate-value bot still loses all 24 new cases', () => {
  losses.forEach((p,i) => verify(cases[i + 0]!, p, 'lost'))
})

test('guided run and both unassisted practice endings', () => {
  assert.equal(lessons.length, line.length)
  verify(guide, line, 'won')
  practice.forEach(({scenario, prefix}, i) => {
    assert.equal(prefix.reduce(apply, initial(scenario)).status, 'live')
    verify(scenario, prefix.concat(finishes[i]!), 'won')
  })
})
