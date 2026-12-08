import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import type { On } from 'claude-code'

import { START, engine, stubAll, watchState } from '../kit'
import type { FileStub } from '../kit'
import type { Handoff } from '../../hooks/handoff/types'

const STATUS = '.claude/session-inspector/status/s1.json'
const STATUS2 = '.claude/session-inspector/status/s2.json'
const status = (o: object = {}): FileStub => ({ text: JSON.stringify({ schema: 1, session: 's1', fullContext: 'fresh-session', ...o }), mtimeMs: 1 })

async function start($: Engine, on: On, o: Parameters<typeof stubAll>[1] = {}) {
  const kit = stubAll(on, o)
  const state = watchState(on)
  engine(on)
  await $.session.start(START)
  const h = (): Handoff => state.get('handoff') as Handoff
  return { ...kit, h }
}

test('a status read after a prompt follows the file into handoff', async ($, on) => {
  const { files, clock, h } = await start($, on)
  expect(h().stackStatus.state).toBe('none')
  files.current[STATUS] = status()
  await $.prompt.submit({ text: 'q', wait: false, origin: { kind: 'composer' } })
  await clock.settle()
  expect(h().stackStatus).toEqual({ state: 'stood-down', reason: null })
})

test('the re-read 2 s after a start-over follows the file', async ($, on) => {
  const { files, session, clock, h } = await start($, on)
  session.id = 's2'
  await $.classic.SessionStart({ source: 'clear' })
  expect(h().stackStatus.state).toBe('none')
  files.current[STATUS2] = status({ session: 's2' })
  await clock.advance(1900)
  expect(h().stackStatus.state).toBe('none')
  await clock.advance(100)
  expect(h().stackStatus).toEqual({ state: 'stood-down', reason: null })
})
