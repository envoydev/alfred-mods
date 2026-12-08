import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import type { On, PromptOrigin } from 'claude-code'

import { START, engine, setUser, stubAll } from '../kit'

const ON = 'Screen recording is on (alfred-mods REC). Until told it is off, do not write secret values, API keys, tokens, passwords, email addresses or phone numbers in replies; refer to them by name, such as "the token in .env". Work on the task as usual.'
const STRICT = `${ON} Also leave out account names, home folder paths and dollar amounts.`
const OFF = 'Screen recording is off (alfred-mods REC): the limit the REC note set on replies no longer applies. Every other instruction about secret values still applies.'

// What the model read beside each prompt, as Claude Code received it beneath the mod
function prompts(on: On): (readonly string[])[] {
  const seen: (readonly string[])[] = []
  on('prompt.submit', (_, e) => {
    seen.push(e.context ?? [])
    return { text: e.text }
  })
  return seen
}

async function ask($: Engine, origin: PromptOrigin = { kind: 'composer' }): Promise<void> {
  await $.prompt.submit({ text: 'q', wait: false, origin })
}

// `rec` sets the level as a person does now, in the user's settings file (spec settings-values S5): the note rides the
// next prompt after the change
async function start($: Engine, on: On): Promise<{ seen: (readonly string[])[]; rec: (level: string) => Promise<void> }> {
  const kit = stubAll(on)
  const seen = prompts(on)
  engine(on, ['prompt.submit'])
  await $.session.start(START)
  return { seen, rec: level => setUser($, kit, { rec: level }) }
}

test('REC on adds the on note to the next composer prompt, once', async ($, on) => {
  const { seen, rec } = await start($, on)
  await ask($)
  await rec('on')
  await ask($)
  await ask($)
  expect(seen).toEqual([[], [ON], []])
})

test('strict adds its line', async ($, on) => {
  const { seen, rec } = await start($, on)
  await rec('strict')
  await ask($, { kind: 'bridge' })
  expect(seen).toEqual([[STRICT]])
})

test('off adds the off note', async ($, on) => {
  const { seen, rec } = await start($, on)
  await rec('on')
  await ask($)
  await rec('off')
  await ask($)
  await ask($)
  expect(seen).toEqual([[ON], [OFF], []])
})

test('on and off again before a prompt adds nothing', async ($, on) => {
  const { seen, rec } = await start($, on)
  await rec('on')
  await rec('off')
  await ask($)
  expect(seen).toEqual([[]])
})

const KEPT = [{ role: 'user' as const, text: 'summary', toolUses: [] }]

test('a main-loop compaction while on arms the note again', async ($, on) => {
  const { seen, rec } = await start($, on)
  await rec('on')
  await ask($)
  await $.session.compact({ trigger: 'auto', messages: KEPT })
  await ask($)
  // An agent's compaction leaves the main loop's history alone
  await $.session.compact({ trigger: 'auto', messages: KEPT, agentId: 'a1' })
  await ask($)
  expect(seen).toEqual([[ON], [ON], []])
})

test('a prompt from a task notice carries no note', async ($, on) => {
  const { seen, rec } = await start($, on)
  await rec('on')
  await ask($, { kind: 'task-notification' })
  await ask($)
  expect(seen).toEqual([[], [ON]])
})

// A plugin beneath the mod refuses the first prompt: the model never read the note, so it rides the next one
test('a prompt dropped beneath gives the note back, so the next prompt carries it once', async ($, on) => {
  const kit = stubAll(on)
  const seen: (readonly string[])[] = []
  let refused = false
  on('prompt.submit', (_, e) => {
    seen.push(e.context ?? [])
    if (refused) return { text: e.text }
    refused = true
    return { drop: 'refused beneath' }
  })
  engine(on, ['prompt.submit'])
  await $.session.start(START)
  await setUser($, kit, { rec: 'on' })
  await ask($)
  await ask($)
  await ask($)
  expect(seen).toEqual([[ON], [ON], []])
})

test('a note given back yields to a later level change', async ($, on) => {
  const kit = stubAll(on)
  const seen: (readonly string[])[] = []
  let refused = false
  on('prompt.submit', (_, e) => {
    seen.push(e.context ?? [])
    if (refused) return { text: e.text }
    refused = true
    return { drop: 'refused beneath' }
  })
  engine(on, ['prompt.submit'])
  await $.session.start(START)
  await setUser($, kit, { rec: 'on' })
  await ask($)
  await setUser($, kit, { rec: 'strict' })
  await ask($)
  await ask($)
  expect(seen).toEqual([[ON], [STRICT], []])
})

// A plugin beneath the mod throws: the note was not read either, and the hook's own .catch enters the prompt bare
test('a prompt whose next rejects gives the note back, so the next prompt carries it once', async ($, on) => {
  const kit = stubAll(on)
  const seen: (readonly string[])[] = []
  let isBroken = true
  on('prompt.submit', (_, e) => {
    seen.push(e.context ?? [])
    if (isBroken) {
      isBroken = false
      throw new Error('beneath failed')
    }
    return { text: e.text }
  })
  engine(on, ['prompt.submit'])
  await $.session.start(START)
  await setUser($, kit, { rec: 'on' })
  await ask($).catch(() => undefined)
  await ask($)
  await ask($)
  expect(seen.slice(-2)).toEqual([[ON], []])
  expect(seen.filter(context => context.includes(ON))).toHaveLength(2)
})
