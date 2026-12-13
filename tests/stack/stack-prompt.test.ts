import { expect, test } from 'claude-code/testing'

import { START, engine, stubAll, watchState } from '../kit'
import type { FileStub } from '../kit'
import type { Stack } from '../../hooks/stack/types'

const STATUS = '.claude/session-inspector/status/s1.json'
const status = (scorer: { on: boolean; level: number; rounds: number }): FileStub => ({
  text: JSON.stringify({ schema: 1, session: 's1', updatedAt: '2026-10-29T14:03:00Z', scorer }), mtimeMs: 1,
})

// Alfred Code writes its modes at its UserPromptSubmit hook, which prompt.submit's `next` runs: the band must show them
// when the prompt's hooks are done, not at the 30 s poll
test('a prompt whose hooks beneath write a new scorer shows it before the 30-second poll', async ($, on) => {
  const kit = stubAll(on, { files: { [STATUS]: status({ on: true, level: 80, rounds: 3 }) } })
  const state = watchState(on)
  engine(on, ['prompt.submit'])
  on('prompt.submit', (_, e) => {
    kit.files.current[STATUS] = status({ on: true, level: 90, rounds: 5 })
    return { text: e.text }
  })
  await $.session.start(START)
  const stack = (): Stack => state.get('stack') as Stack
  expect(stack().scorer).toEqual({ on: true, level: 80, rounds: 3, end: 'rounds', stall: null })
  await $.prompt.submit({ text: '/alfred-code:mode:scoring on 90 5', wait: false, origin: { kind: 'composer' } })
  await kit.clock.settle()
  expect(stack().scorer).toEqual({ on: true, level: 90, rounds: 5, end: 'rounds', stall: null })
})
