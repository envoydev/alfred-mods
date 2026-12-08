import { expect, test } from 'claude-code/testing'

import { PRESS_FAILED, PRESS_MESSAGE_CELLS } from '../../hooks/core/constants'
import { pressFailedText } from '../../hooks/core/press'

test('a press failure names the message of an Error', () => {
  expect(pressFailedText(new Error('disk full'))).toBe(`${PRESS_FAILED} disk full`)
})

test('a press failure names a thrown string as it is', () => {
  expect(pressFailedText('refused')).toBe(`${PRESS_FAILED} refused`)
})

test('a long multi-line message is cut to its first line and to the cell limit', () => {
  const text = pressFailedText(new Error(`${'x'.repeat(300)}\nsecond line`))
  expect(text).not.toContain('\n')
  expect(text).not.toContain('second')
  expect(text).toBe(`${PRESS_FAILED} ${'x'.repeat(PRESS_MESSAGE_CELLS - 1)}…`)
})
