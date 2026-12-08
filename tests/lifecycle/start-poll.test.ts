import { expect, test } from 'claude-code/testing'

import { START, engine, stubAll, watchState } from '../kit'
import type { Stack } from '../../hooks/stack/types'

const STATUS = '.claude/session-inspector/status/s1.json'
const STEP_KEY = 'step:old-session:plan'
const STATUS_FILE = {
  text: JSON.stringify({
    schema: 1, session: 's1', fullContext: 'fresh-session', updatedAt: '2026-10-29T14:03:00Z',
    model: 'claude-opus-5-5', window: 1000000, resumeAt: 150000, autoRun: true,
    scorer: { on: true, level: 80, rounds: 3 }, handoffPrompt: 'continue',
  }),
  mtimeMs: 1,
}

test('a refused read of a stored step key at the session start still arms the 30-second poll', async ($, on) => {
  const { clock, files } = stubAll(on, { store: { [STEP_KEY]: { ms: 1 } }, refuseStore: [STEP_KEY] })
  const state = watchState(on)
  engine(on)
  await $.session.start(START)
  files.current[STATUS] = STATUS_FILE
  await clock.advance(30_000)
  expect(state.get('stack') as Stack).toMatchObject({ state: 'used', hasPrompt: true })
})
