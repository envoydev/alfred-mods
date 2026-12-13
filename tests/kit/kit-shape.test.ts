// The kit and stack atoms moved their shape tags with the scoring end (kit-2 to kit-3, stack-3 to stack-4): a value stored
// under an earlier tag is dropped once and the atom starts from its start value, so the band draws none of it
import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import type { On } from 'claude-code'

import { engine, rows, seedState, stubAll } from '../kit'

const ABOVE = { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 12, bodyColumns: 160, scroll: { offset: 0, bodyRows: 12 }, view: {} }

// A stored kit and stack that would each draw a modes line, under the tags the atoms carry now or under the earlier ones
const KIT_VALUE = { values: { autoRun: 'on', scoring: 'on', passScore: 90 } }
const STACK_VALUE = {
  state: 'used', reason: null, fullContext: 'compact', model: null, window: null, resumeAt: null, hasNoOffer: false, autoRun: true,
  scorer: { on: true, level: 90, rounds: 3 }, autoCompact: null, hasPrompt: false, plan: null, updatedAt: null, readAt: 0, ignoredFields: [],
}

async function bandRows(on: On, stored: Record<string, unknown>, $: Engine): Promise<string[]> {
  seedState(on, stored)
  stubAll(on, { band: 'unset', quiet: 'unset' })
  engine(on)
  return rows(await $.ui.mount({ plugin: 'alfred-mods', surface: 'terminal', component: 'AbovePrompt', props: ABOVE }), { keepOrg: true })
}

test('a stored kit under kit-2 and a stored stack under stack-3 are dropped and read again, so the band draws neither', async ($, on) => {
  const lines = await bandRows(on, { kit: { shape: 'kit-2', value: KIT_VALUE }, stack: { shape: 'stack-3', value: STACK_VALUE } }, $)
  expect(lines.some(line => line.startsWith('claude-kit:'))).toBe(false)
  expect(lines.some(line => line.startsWith('alfred-code:'))).toBe(false)
})

test('the same values under the current tags are kept and drawn', async ($, on) => {
  const lines = await bandRows(on, { kit: { shape: 'kit-3', value: KIT_VALUE }, stack: { shape: 'stack-4', value: { ...STACK_VALUE, scorer: { on: true, level: 90, rounds: 3, end: 'rounds', stall: null } } } }, $)
  expect(lines).toContain('claude-kit: auto-run · scoring 90 3')
  expect(lines).toContain('alfred-code: auto-run · scoring 90 3')
})
