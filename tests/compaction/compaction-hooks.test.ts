import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { PRESENTATION, START, engine, step, stepEngine, stubAll, watchState } from '../kit'
import type { Handoff } from '../../hooks/handoff/types'
import type { Session } from '../../hooks/session/types'

const PANE = { title: 'Inspect', isFocused: false, bodyColumns: 100, placement: 'dock' as const, scroll: { offset: 0, bodyRows: 30 }, view: {} }
const MAIN = { input_tokens: 0, output_tokens: 500, cache_read_input_tokens: 169_200, cache_creation_input_tokens: 10_800, model: 'claude-opus-5-5' }
const MESSAGES = [{ role: 'user' as const, text: 'summary', toolUses: [] }]
const measure = ($: Engine, tokens: number) =>
  $.session.measure({ context: { tokens, window: 200_000, percent: Math.round(tokens / 2000) }, rateLimits: [], changed: ['context'] })

test('a compaction from Compact and one from Claude Code each re-arm the handoff ask once', async ($, on) => {
  const { clock } = stubAll(on)
  const state = watchState(on)
  engine(on)
  stepEngine(on, () => MAIN)
  await $.session.start(START)
  const handoff = (): Handoff => state.get('handoff') as Handoff
  const compactions = (): number => (state.get('session') as Session).compactions
  await step($, { turnId: 't0', index: 0, model: 'claude-opus-5-5', messageCount: 1 })
  await $.command.run({ command: 'inspect', args: 'cache', origin: { kind: 'composer' }, presentation: PRESENTATION })
  const pane = await $.ui.mount({ plugin: 'alfred-mods', surface: 'terminal', component: 'Pane', requestId: 'inspect', props: PANE })

  await measure($, 164_000)
  expect(handoff().isAskUp).toBe(true)
  await pane.press({ key: 'compact' })
  await clock.settle()
  expect(handoff().isAskUp).toBe(false)
  expect(compactions()).toBe(1)

  await measure($, 40_000)
  await measure($, 164_000)
  expect(handoff().isAskUp).toBe(true)
  await $.session.compact({ trigger: 'auto', messages: MESSAGES })
  expect(handoff().isAskUp).toBe(false)
  expect(compactions()).toBe(2)
})
