import assert from 'node:assert/strict'
import { test } from 'node:test'
import { guide, line, cases } from './content.ts'
import { initial, apply } from './rules.ts'
import { sprite } from './icons.ts'
import { names } from './catalog.ts'
import { board, intermission, history } from './board.ts'

test('ingredients keep their names, artwork and shelf position after use', () => {
  let s = initial(guide)
  for (const id of line) {
    const html = board(s)
    const cards = [...html.matchAll(/<button [^>]*data-op="move".*?<\/button>/gs)]
    assert.equal(cards.length, guide.ids.length)
    assert.ok(html.includes('Fill ' + 'AB'[s.drops.length % 2]))
    guide.ids.forEach((k, i) => {
      const card = cards[i]![0]
      assert.ok(card.includes(sprite(k - 1)))
      assert.ok(card.includes(names[k - 1]!))
      assert.equal(card.includes('disabled'), s.drops.includes(k))
      const used = s.drops.indexOf(k)
      if (used >= 0) assert.ok(card.includes('Used in ' + 'AB'[used % 2]))
    })
    s = apply(s, id)
  }
})

test('review the real failed pair and full final chain before starting a second try', () => {
  const c = cases[0]!
  const path = [1, 11, 15, 9, 13, 7]
  const s = path.reduce(apply, initial(c))
  const html = intermission(s)
  assert.match(html, /Begin try 2/)
  assert.match(html, /Ember key · 8 rules · Sent \+1 Heat to A/)
  assert.match(html, /Brilliance, 6 of 5, 1 over/)
  assert.match(html, /Resonance, 5 of 7, 2 short/)
  const entries = history(c, path)
  assert.ok(entries.indexOf('Drop 6') < entries.indexOf('Drop 1'))
  assert.match(entries, /Rule 10.*Target B.*Sent \+1 Heat to A · 6 → 7/s)
  assert.match(board(s), /First recipe/)
  assert.match(board(s), /Heat plus /)
})

test('vessels keep alternating ingredients, measure each axis and show only the last spark', () => {
  let s = initial(guide)
  for (const id of line) {
    const html = board(s)
    const sockets = [...html.matchAll(/class="sockets">(.*?)<\/div>/gs)]
    assert.equal(sockets.length, 2)
    assert.equal(html.match(/class="open"/g)?.length, 1)
    assert.equal(html.match(/class="vial"/g)?.length, 10)
    assert.equal(html.match(/class="filled"/g)?.length ?? 0, s.drops.length)
    s.drops.forEach((k, i) => assert.ok(sockets[i % 2]![1]!.includes(sprite(k - 1))))
    if (s.drops.length === 1) assert.doesNotMatch(html, /Spark sent to/)
    if (s.drops.length === 3) assert.match(html, /\+1 Resonance.*A → B.*Spark sent to B/s)
    if (s.drops.length === 4) assert.match(html, /\+1 Motion.*A ← B.*Spark sent to A/s)
    s = apply(s, id)
  }
})
