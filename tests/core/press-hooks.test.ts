import { expect, test } from 'claude-code/testing'

import { PRESS_FAILED } from '../../hooks/core/constants'
import { settlePress, settlePresses } from '../../hooks/core/effects'

const engineWith = (seen: string[]) => ({ ui: { toast: (text: string) => void seen.push(text) } }) as never

test('a press whose work rejects resolves and tells the failure in a toast', async () => {
  const seen: string[] = []
  await settlePress(engineWith(seen), () => Promise.reject(new Error('copy refused')))()
  expect(seen).toEqual([`${PRESS_FAILED} copy refused`])
})

test('a press whose work throws at once is told the same way', async () => {
  const seen: string[] = []
  await settlePress(engineWith(seen), () => { throw new Error('no pane') })()
  expect(seen).toEqual([`${PRESS_FAILED} no pane`])
})

test('a press whose work succeeds raises no toast', async () => {
  const seen: string[] = []
  await settlePress(engineWith(seen), () => 'done')()
  expect(seen).toEqual([])
})

test('every handler of a press map settles its own failure', async () => {
  const seen: string[] = []
  const settled = settlePresses(engineWith(seen), { a: () => Promise.reject(new Error('a failed')), b: () => undefined })
  await settled.a?.()
  await settled.b?.()
  expect(seen).toEqual([`${PRESS_FAILED} a failed`])
})

test('a failing press still resolves when the toast itself throws', async () => {
  const noToast = { ui: { toast: () => { throw new Error('toast refused') } } } as never
  await expect(settlePress(noToast, () => Promise.reject(new Error('copy refused')))()).resolves.toBeUndefined()
})
