import { test } from 'node:test'
import assert from 'node:assert/strict'
import { guide, line } from './content.ts'
import { apply, initial, legal, brew } from './rules.ts'

test('a long reaction sends one spark and the sixth drop changes a full cup', () => {
  const five = brew(guide, line.slice(0, 5)),
    last = five.log[4]!
  assert.equal(last.fires.length, 6)
  assert.equal(last.axis, 0)
  assert.deepEqual(last.receiver, [3, 3, 3, 3, 3])
  assert.equal(five.cups[0]![0], guide.goals[0]![0]! - 1)
  assert.deepEqual(brew(guide, line).cups, guide.goals)
})

test('a miss restores every item and preserves the first chain until a second submission', () => {
  const miss = line.slice().reverse()
  const s = miss.reduce(apply, initial(guide))
  assert.equal(s.status, 'live')
  assert.deepEqual(s.first, miss)
  assert.deepEqual(legal(s), guide.ids)
  assert.equal(line.reduce(apply, s).status, 'won')
  assert.equal(miss.reduce(apply, s).status, 'lost')
  assert.throws(() => apply(apply(s, line[0]!), line[0]!))
})
