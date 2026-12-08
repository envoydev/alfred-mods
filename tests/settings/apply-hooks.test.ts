// The settings apply flow: the read and the apply run in one queue, and a REC change is told once, at the apply
import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import type { On } from 'claude-code'

import { recStatus } from '../../hooks/rec/rec'
import { PRESENTATION, START, engine, stubAll, watchState } from '../kit'
import type { Handoff } from '../../hooks/handoff/types'

const REC_ON = recStatus('on', 0)
const MOVED = 'Add "alfred-mods": { "rec": "strict" } to ~/.claude/settings.json - the choices your earlier commands made'

const PANE = { title: 'REC words', isFocused: false, bodyColumns: 100, placement: 'dock' as const, scroll: { offset: 0, bodyRows: 30 }, view: {} }
const mod = (fields: Record<string, unknown>): Record<string, unknown> => ({ 'alfred-mods': fields })
const command = async ($: Engine, name: string, args: string): Promise<string> =>
  (await $.command.run({ command: name, args, origin: { kind: 'composer' }, presentation: PRESENTATION })).text ?? ''

async function start($: Engine, on: On, o: Parameters<typeof stubAll>[1] = {}) {
  const kit = stubAll(on, { band: 'unset', quiet: 'unset', ...o })
  const state = watchState(on)
  engine(on)
  await $.session.start(START)
  return { ...kit, state, handoff: (): Handoff => state.get('handoff') as Handoff }
}

test('a REC level /rec sees is told by /rec, once', async ($, on) => {
  const { toasts, clock, sources } = await start($, on, { sources: { user: mod({ rec: 'off' }) } })
  sources.user['alfred-mods'] = { rec: 'on' }
  await command($, 'rec', '')
  expect(toasts).toEqual([REC_ON])
  await $.classic.ConfigChange({ source: 'user_settings' })
  await clock.advance(0)
  expect(toasts).toEqual([REC_ON])
  await clock.advance(30_000)
  expect(toasts).toEqual([REC_ON])
})

test('bare /inspect band applies a band mode set by hand, with no ConfigChange', async ($, on) => {
  const { sources, state } = await start($, on)
  const before = state.get('band') as { mode: string }
  sources.user['alfred-mods'] = { band: before.mode === 'full' ? 'off' : 'full' }
  await command($, 'inspect', 'band')
  expect((state.get('band') as { mode: string }).mode).not.toBe(before.mode)
})

for (const verb of ['alfred-mods:init', 'alfred-mods:configure']) {
  test(`bare /${verb} applies a band mode set by hand, with no ConfigChange`, async ($, on) => {
    const { sources, state } = await start($, on)
    const before = state.get('band') as { mode: string }
    sources.user['alfred-mods'] = { band: before.mode === 'full' ? 'off' : 'full' }
    await command($, verb, '')
    expect((state.get('band') as { mode: string }).mode).not.toBe(before.mode)
  })
}

test('a word added in the REC words pane reaches the status line at once, with no clock tick', async ($, on) => {
  const { statuses, sources } = await start($, on, { sources: { user: mod({ rec: 'on' }) } })
  expect(statuses[statuses.length - 1]).toBe('● REC')
  const ui = await $.ui.mount({ plugin: 'alfred-mods', surface: 'terminal', component: 'Pane', requestId: 'rec', props: PANE })
  await ui.input({ key: 'word', text: 'REC' })
  expect(sources.user['alfred-mods']).toEqual({ rec: 'on' })
  expect(statuses[statuses.length - 1]).not.toBe('● REC')
  await ui.unmount()
})

test('bare /auto-handoff tells a REC level it sees first, once', async ($, on) => {
  const { toasts, clock, sources } = await start($, on, { sources: { user: mod({ rec: 'off' }) } })
  sources.user['alfred-mods'] = { rec: 'on' }
  await command($, 'auto-handoff', '')
  expect(toasts).toEqual([REC_ON])
  await clock.advance(30_000)
  expect(toasts).toEqual([REC_ON])
})

test('two applies close together tell a REC change once', async ($, on) => {
  const { toasts, clock, sources } = await start($, on)
  sources.user['alfred-mods'] = { rec: 'on' }
  await $.classic.ConfigChange({ source: 'user_settings' })
  await $.classic.ConfigChange({ source: 'user_settings' })
  await clock.advance(0)
  expect(toasts).toEqual([REC_ON])
})

test('the first apply of a run tells no REC level and shows the moved toast', async ($, on) => {
  const { toasts } = await start($, on, { moved: 'unset', store: { 'settings:rec': 'strict' } })
  expect(toasts).toEqual([MOVED])
})

test('a second session start with another REC level tells no REC status', async ($, on) => {
  const { toasts, sources } = await start($, on, { sources: { user: mod({ rec: 'on' }) } })
  sources.user['alfred-mods'] = { rec: 'off' }
  await $.session.start(START)
  expect(toasts).toEqual([])
})

test('/rec reads the words another session stored', async ($, on) => {
  const { store } = await start($, on)
  expect(await command($, 'rec', '')).toContain(recStatus('off', 0))
  store.set('rec:words', ['Acme', 'Globex'])
  expect(await command($, 'rec', '')).toContain(recStatus('off', 2))
})

test('/auto-handoff names the mode a hand edit set', async ($, on) => {
  const { sources, handoff } = await start($, on)
  expect((await command($, 'auto-handoff', '')).split('\n')[0]).toContain('Handoff: ask at 80%')
  sources.user['alfred-mods'] = { handoff: 'auto', handoffAt: 70 }
  expect((await command($, 'auto-handoff', '')).split('\n')[0]).toContain('Handoff: auto at 70% · ctx – · mode from ~/.claude/settings.json · first ask from ~/.claude/settings.json')
  expect(handoff()).toMatchObject({ mode: 'auto', threshold: 70 })
})
