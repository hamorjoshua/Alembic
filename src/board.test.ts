import { test } from 'node:test'
import assert from 'node:assert/strict'
import { guide, line } from './content.ts'
import { initial, apply } from './rules.ts'
import { sprite } from './icons.ts'
import { names } from './catalog.ts'
import { board } from './board.ts'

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
