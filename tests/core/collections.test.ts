import { expect, test } from 'claude-code/testing'

import { keepNewest } from '../../hooks/core/collections'

test('keepNewest drops the oldest entries of a Map past the limit, in the order they were added', () => {
  const items = new Map([['a', 1], ['b', 2], ['c', 3], ['d', 4]])
  keepNewest(items, 2)
  expect([...items.keys()]).toEqual(['c', 'd'])
})

test('keepNewest leaves a Set at the limit as it is, and keeps the 500 newest by default', () => {
  const small = new Set(['a', 'b'])
  keepNewest(small, 2)
  expect([...small]).toEqual(['a', 'b'])
  const large = new Set(Array.from({ length: 501 }, (_, index) => index))
  keepNewest(large)
  expect(large.size).toBe(500)
  expect(large.has(0)).toBe(false)
})
