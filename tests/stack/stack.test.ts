import { expect, test } from 'claude-code/testing'

import { bandLines } from '../../hooks/band/band'
import { widthOf } from '../../hooks/core/format'
import { handoffLines } from '../../hooks/handoff/handoff'
import { STACK_TOASTS } from '../../hooks/stack/constants'
import { fillReady, fillToast, modelsAgree, parseStack, runwayOf, stackLines } from '../../hooks/stack/stack'
import { usageLines } from '../../hooks/inspect/tabs'
import { lineText } from '../kit'
import type { BandInput } from '../../hooks/band/types'
import type { Line } from '../../hooks/core/types'
import type { HandoffView } from '../../hooks/handoff/types'
import type { Turn, Usage } from '../../hooks/session/types'
import type { Stack } from '../../hooks/stack/types'

const PROMPT = 'Read docs/work/plans/inspector.md, check that branch feat/x is checked out, and continue from its Resume: line (Task 3).\nThen run npm test.'
const FULL = {
  schema: 1, session: 's1', fullContext: 'fresh-session', updatedAt: '2026-10-29T14:03:00Z',
  model: 'claude-opus-5-5', window: 1000000, resumeAt: 150000, autoRun: true,
  scorer: { on: true, level: 80, rounds: 3 }, handoffPrompt: PROMPT,
}
const file = (over: Record<string, unknown> = {}) => JSON.stringify({ ...FULL, ...over })

test('a full valid file reads every field', () => {
  const r = parseStack(file(), 's1')
  expect(r).toEqual({
    state: 'used',
    fields: {
      fullContext: 'fresh-session', model: 'claude-opus-5-5', window: 1000000, resumeAt: 150000, hasNoOffer: false,
      autoRun: true, scorer: { on: true, level: 80, rounds: 3, end: 'rounds', stall: null }, autoCompact: null, plan: null, updatedAt: Date.parse('2026-10-29T14:03:00Z'), ignoredFields: [],
    },
    prompt: PROMPT,
  })
})

test('each bad form reads as unknown and is listed', () => {
  const bad: [string, unknown][] = [
    ['model', ''], ['model', 'm'.repeat(101)], ['model', 'a\u0007b'],
    ['window', 999], ['window', 10_000_001], ['window', 1.5], ['window', '150000'],
    ['resumeAt', 999], ['resumeAt', 1000000], ['resumeAt', 1000001], ['resumeAt', '150000'],
    ['autoRun', 'true'], ['autoRun', 1],
    ['scorer', { on: 'yes', level: 80, rounds: 3 }], ['scorer', { on: true, level: 0, rounds: 3 }],
    ['scorer', { on: true, level: 101, rounds: 3 }], ['scorer', { on: true, level: 80, rounds: 0 }],
    ['scorer', { on: true, level: 80, rounds: 11 }], ['scorer', []],
    ['handoffPrompt', ''], ['handoffPrompt', 'p'.repeat(1001)], ['handoffPrompt', 'a\u0000b'],
  ]
  for (const [field, value] of bad) {
    const r = parseStack(file({ [field]: value }), 's1')
    if (r.state !== 'used') throw new Error(`${field} ${JSON.stringify(value)}: the file was not used`)
    expect(r.fields.ignoredFields).toEqual([field])
    const got = field === 'handoffPrompt' ? r.prompt : (r.fields as Record<string, unknown>)[field]
    expect(got).toBe(null)
    // The rest of the file still counts
    expect(r.fields.fullContext).toBe('fresh-session')
    if (field !== 'model') expect(r.fields.model).toBe('claude-opus-5-5')
    if (field !== 'handoffPrompt') expect(r.prompt).toBe(PROMPT)
  }
})

test('a missing field is unknown and not listed', () => {
  const r = parseStack(JSON.stringify({ schema: 1, session: 's1', fullContext: 'compact' }), 's1')
  expect(r).toEqual({
    state: 'used',
    fields: { fullContext: 'compact', model: null, window: null, resumeAt: null, hasNoOffer: false, autoRun: null, scorer: null, autoCompact: null, plan: null, updatedAt: null, ignoredFields: [] },
    prompt: null,
  })
})

test('resumeAt null sets hasNoOffer', () => {
  const r = parseStack(file({ resumeAt: null }), 's1')
  if (r.state !== 'used') throw new Error('not used')
  expect(r.fields.resumeAt).toBe(null)
  expect(r.fields.hasNoOffer).toBe(true)
  expect(r.fields.ignoredFields).toEqual([])
})

test('resumeAt under 10,000,000 counts when window is unknown', () => {
  const r = parseStack(file({ window: 'big', resumeAt: 150000 }), 's1')
  if (r.state !== 'used') throw new Error('not used')
  expect(r.fields.window).toBe(null)
  expect(r.fields.resumeAt).toBe(150000)
  expect(r.fields.ignoredFields).toEqual(['window'])
  const missing = parseStack(JSON.stringify({ ...FULL, window: undefined, resumeAt: 9_999_999 }), 's1')
  if (missing.state !== 'used') throw new Error('not used')
  expect(missing.fields.resumeAt).toBe(9_999_999)
})

test('updatedAt that does not parse is unknown and not listed', () => {
  for (const updatedAt of ['yesterday', 12345, null]) {
    const r = parseStack(file({ updatedAt }), 's1')
    if (r.state !== 'used') throw new Error('not used')
    expect(r.fields.updatedAt).toBe(null)
    expect(r.fields.ignoredFields).toEqual([])
  }
})

test('line feeds and tabs pass in handoffPrompt', () => {
  const text = 'Read a.md\n\tthen b'
  const r = parseStack(file({ handoffPrompt: text }), 's1')
  if (r.state !== 'used') throw new Error('not used')
  expect(r.prompt).toBe(text)
  expect(r.fields.ignoredFields).toEqual([])
})

test('null scorer and null model are unknown and not listed', () => {
  const r = parseStack(file({ scorer: null, model: null, handoffPrompt: null, window: null }), 's1')
  if (r.state !== 'used') throw new Error('not used')
  expect(r.fields.scorer).toBe(null)
  expect(r.fields.model).toBe(null)
  expect(r.fields.window).toBe(null)
  expect(r.prompt).toBe(null)
  expect(r.fields.ignoredFields).toEqual([])
})

test("a bad fullContext is unknown and listed, Phase 4's runs", () => {
  const r = parseStack(file({ fullContext: 'later' }), 's1')
  if (r.state !== 'used') throw new Error('not used')
  expect(r.fields.fullContext).toBe(null)
  expect(r.fields.ignoredFields).toEqual(['fullContext'])
  expect(parseStack(file({ fullContext: 'off' }), 's1')).toMatchObject({ state: 'used', fields: { fullContext: 'off', ignoredFields: [] } })
})

test("Phase 4's reasons come through", () => {
  expect(parseStack('{', 's1')).toEqual({ state: 'ignored', reason: 'not JSON' })
  expect(parseStack('[1]', 's1')).toEqual({ state: 'ignored', reason: 'not JSON' })
  expect(parseStack(JSON.stringify({ session: 's1' }), 's1')).toEqual({ state: 'ignored', reason: 'no schema' })
  expect(parseStack(file({ schema: 2 }), 's1')).toEqual({ state: 'ignored', reason: 'schema 2' })
  expect(parseStack(file(), 's2')).toEqual({ state: 'ignored', reason: 'another session' })
})

// Task 4: the runway
const STACK: Stack = {
  state: 'used', reason: null, fullContext: 'fresh-session', model: 'claude-opus-5-5', window: 1000000, resumeAt: 150000, hasNoOffer: false,
  autoRun: true, scorer: { on: true, level: 80, rounds: 3, end: 'rounds', stall: null }, autoCompact: null, plan: null, hasPrompt: true, updatedAt: null, readAt: 0, ignoredFields: [],
}
const USAGE: Usage = { contextTokens: 93_000, contextWindow: 1_000_000, contextPercent: 9, startedAt: 0, rateWindows: [], costUsd: null, todayUsd: null, readingAt: 0 }
const BASE: BandInput = {
  now: 0, columns: 120, isWorking: false,
  live: { turnId: null, startedAt: null, toolCalls: 0, toolFailures: 0, runningCalls: [], promptAt: null },
  usage: USAGE,
  session: { model: null, effort: null, compactions: 0, lastCompactAt: null, lastPromptAt: null, lastReplyAt: null, turnCount: 0, waitingPrompts: [], mainToolCalls: 0 },
  turns: [], newFailures: 0, pace: {}, agents: [],
  cache: {
    tier: null, tierAt: null, tierBilling: null, config: { pin: null, isIdleCompactOff: false, idleMinTokens: 200_000, isIdleSurface: false },
    ratePerToken: null, rateModel: null, lastRequestAt: null, lastRequest: null, sessionCounts: { read: 0, write: 0, input: 0 }, toastedForRequestAt: null,
  },
  plan: null, isPlanInvalid: false, score: null,
}
const turn = (n: number, contextPercent: number): Turn => ({
  turnNumber: n, turnId: `t${n}`, promptAt: null, replyAt: 0, durationMs: 1000, tokensIn: 0, tokensOut: 0, toolCalls: 0, toolFailures: 0, contextPercent, endReason: 'answer',
})
const text = (l: Line): string => lineText(l)
const RUNWAY = { percent: 62, resumeAt: 150000, at: 15 }

test('resumeAt with no window reads under 10,000,000', () => {
  expect(parseStack(file({ window: null, resumeAt: 10_000_000 }), 's1')).toMatchObject({ state: 'used', fields: { resumeAt: null, ignoredFields: ['resumeAt'] } })
  expect(parseStack(file({ window: null, resumeAt: 9_999_999 }), 's1')).toMatchObject({ state: 'used', fields: { resumeAt: 9_999_999, ignoredFields: [] } })
})

test('modelsAgree', () => {
  expect(modelsAgree('claude-opus-5-5[1m]', 'claude-opus-5-5')).toBe(true)
  expect(modelsAgree('Claude-Opus-5-5', 'claude-opus-5-5')).toBe(true)
  expect(modelsAgree(null, 'claude-opus-5-5')).toBe(true)
  expect(modelsAgree('claude-opus-5-5', null)).toBe(true)
  expect(modelsAgree('claude-opus-5-5', 'claude-sonnet-5-5')).toBe(false)
})

test('runwayOf', () => {
  expect(runwayOf(STACK, USAGE, 'claude-opus-5-5')).toEqual({ percent: 62, resumeAt: 150000, at: 15 })
  expect(runwayOf(STACK, { ...USAGE, contextTokens: 157_500 }, null)?.percent).toBe(105)
  expect(runwayOf(STACK, { ...USAGE, contextWindow: null }, null)).toEqual({ percent: 62, resumeAt: 150000, at: null })
  expect(runwayOf({ ...STACK, fullContext: 'compact' }, USAGE, null)).toBe(null)
  expect(runwayOf({ ...STACK, fullContext: 'off' }, USAGE, null)).toBe(null)
  expect(runwayOf({ ...STACK, resumeAt: null, hasNoOffer: true }, USAGE, null)).toBe(null)
  expect(runwayOf({ ...STACK, state: 'ignored', reason: 'schema 2' }, USAGE, null)).toBe(null)
  expect(runwayOf(STACK, USAGE, 'claude-sonnet-5-5')).toBe(null)
  expect(runwayOf(STACK, { ...USAGE, contextTokens: null }, null)).toBe(null)
})

test('the band measures ctx against the runway at 120 and 90 columns', () => {
  for (const columns of [120, 90]) {
    const lines = bandLines({ ...BASE, columns, runway: RUNWAY })
    expect(lines).toHaveLength(1)
    expect(text(lines[0]!)).toBe('ctx ▰▰▰▱▱ 62% of 150k')
  }
  expect(text(bandLines({ ...BASE, runway: { ...RUNWAY, percent: 105 } })[0]!).startsWith('ctx ▰▰▰▰▰ 105% of 150k')).toBe(true)
  // Without a runway, the core item
  expect(text(bandLines(BASE)[0]!)).toBe('ctx ▱▱▱▱▱ 9%')
})

test('the forecast counts turns to the runway', () => {
  const lines = bandLines({ ...BASE, turns: [turn(1, 5), turn(2, 7), turn(3, 9)], runway: RUNWAY, forecast: { at: 15, label: '150k' } })
  expect(lines.map(text).join('\n')).toContain('62% of 150k ≈3 turns')
})

test('the band goes hot at 60% of the runway', () => {
  const calm = bandLines({ ...BASE, runway: { ...RUNWAY, percent: 59 } })[0]!
  expect(calm.every(s => !('text' in s) || s.tone === 'dim')).toBe(true)
  const hot = bandLines({ ...BASE, runway: { ...RUNWAY, percent: 60 } })
  expect(hot.flat().some(s => 'text' in s && s.text === ' 60%' && s.tone === 'warn')).toBe(true)
})

test('the Usage tab counts turns to the runway, else to 80%', () => {
  const input = {
    ...BASE, turns: [turn(1, 5), turn(2, 7), turn(3, 9)], failures: [], stats: {},
    totals: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, stepOutput: 0, stepMs: 0 }, view: { tab: 'usage' as const, expandedIds: [], pinnedPlan: null },
  }
  expect(usageLines({ ...input, forecast: { at: 15, label: '150k' } }).map(text).join('\n')).toContain('≈3 turns to 150k')
  expect(usageLines({ ...input, forecast: { at: 15, label: '80%' } }).map(text).join('\n')).toContain('≈3 turns to 80%')
  expect(usageLines({ ...input, turns: [turn(1, 50), turn(2, 60), turn(3, 70)] }).map(text).join('\n')).toContain('≈1 turns to 80%')
})

test('the Usage tab labels tok/s an average', () => {
  const input = {
    ...BASE, turns: [], failures: [], stats: {},
    totals: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, stepOutput: 7000, stepMs: 100_000 }, view: { tab: 'usage' as const, expandedIds: [], pinnedPlan: null },
  }
  expect(usageLines(input).map(text).join('\n')).toContain(' · ≈70 tok/s avg')
})

const VIEW: HandoffView = {
  mode: 'ask', threshold: 80, isAskUp: false, percent: 31, compactPoint: 300_000, window: 1_000_000, handledStep: null, lastSave: null,
  stackStatus: { state: 'stood-down', reason: null }, isWorking: false, runway: null,
}

test('the stood-down HANDOFF row reads the runway', () => {
  expect(text(handoffLines({ ...VIEW, runway: RUNWAY }, 100)[1]!)).toBe('ctx 62% of 150k · handoff by Alfred Code')
  expect(text(handoffLines(VIEW, 100)[1]!)).toBe('ctx 31% of 300k · handoff by Alfred Code')
})

test("REC takes a line of its own, and with the runway every gauge, reset and the cost stay whole", () => {
  const windows = [{ kind: 'five_hour', percentUsed: 45, resetsAt: '2026-10-28T17:00:00Z' }, { kind: 'seven_day', percentUsed: 20, resetsAt: '2026-10-31T09:00:00Z' }]
  const usage = { ...USAGE, rateWindows: windows, costUsd: 1.23 }
  for (const columns of [90, 100]) {
    const lines = bandLines({ ...BASE, columns, usage, rec: { level: 'on', words: 0 }, runway: RUNWAY })
    expect(text(lines[0]!)).toBe('● REC')
    expect(text(lines[1]!)).toMatch(/^ctx ▰▰▰▱▱ 62% of 150k.* 5h .*\(\d\d\.\d\d \d\d:\d\d\).* 7d .*\(\d\d\.\d\d \d\d:\d\d\)/)
    if (columns >= 100) expect(text(lines[1]!)).toContain('$1.23')
    for (const l of lines) expect(widthOf(l)).toBeLessThanOrEqual(columns)
  }
})

// Task 6: the press-time check and the toast by outcome
test('fillReady: a used file owning the full context, with a prompt', () => {
  expect(fillReady(STACK, 'Read a.md')).toBe(true)
  expect(fillReady({ ...STACK, fullContext: 'compact' }, 'Read a.md')).toBe(true)
  expect(fillReady(STACK, null)).toBe(false)
  expect(fillReady({ ...STACK, fullContext: 'off' }, 'Read a.md')).toBe(false)
  expect(fillReady({ ...STACK, fullContext: null }, 'Read a.md')).toBe(false)
  expect(fillReady({ ...STACK, state: 'ignored', reason: 'unreadable' }, 'Read a.md')).toBe(false)
  expect(fillReady({ ...STACK, state: 'none', reason: 'no status file for this session' }, 'Read a.md')).toBe(false)
})

test('fillToast by outcome', () => {
  expect(fillToast({ isFilled: true })).toBe("Alfred Code's resume prompt filled - Enter in the prompt box sends it")
  expect(fillToast({ isFilled: false, refusal: 'dialog' })).toBe('A dialog holds the keys: close it, then press f again')
  expect(fillToast({ isFilled: false, refusal: 'no_composer' })).toBe('No prompt box here to fill')
  expect(fillToast({ isFilled: false })).toBe("Alfred Code's resume prompt was not filled")
})

test('a fill the app left unanswered says so, and a refusal this build does not know reads as not filled', () => {
  expect(fillToast({ isFilled: false, refusal: 'unanswered' })).toBe('The app did not answer in time: press f again')
  expect(fillToast({ isFilled: false, refusal: 'a-later-reason' })).toBe("Alfred Code's resume prompt was not filled")
  expect(STACK_TOASTS.notEmpty).toBe("Prompt not empty: clear it, then press f to fill Alfred Code's resume prompt")
  expect(STACK_TOASTS.gone).toBe('Alfred Code has no resume prompt now')
})

// Auto-compact beside auto-run and the scorer (the owner, 2026-11-12: '"auto-run | auto-compact 490k | scorer 80"'),
// from alfred-code's status file, schema 1, add-only: `autoCompact: { on, at } | null`
test('autoCompact reads on and at, or null; a bad form is unknown and listed', () => {
  const at = (v: unknown) => {
    const r = parseStack(file({ autoCompact: v }), 's1')
    if (r.state !== 'used') throw new Error('not used')
    return r.fields
  }
  expect(at({ on: true, at: 490000 }).autoCompact).toEqual({ on: true, at: 490000 })
  expect(at({ on: false, at: null }).autoCompact).toEqual({ on: false, at: null })
  expect(at(null)).toMatchObject({ autoCompact: null, ignoredFields: [] })
  for (const bad of [{ on: 'yes', at: 490000 }, { on: true, at: 0 }, { on: true, at: 1.5 }, { on: true, at: '490000' }, { on: true }, [], 'on', true]) {
    expect(at(bad)).toMatchObject({ autoCompact: null, ignoredFields: ['autoCompact'], fullContext: 'fresh-session', autoRun: true })
  }
})

// The plan folder the session works on (alfred-code's plan folder contract, schema 1, add-only, the user's ruling of
// 2026-11-13): relative to the project root with forward slashes, or null. The mod reads only what sits inside it.
test('plan reads a relative folder, without its trailing slash, or null; a path that leaves the project is unknown', () => {
  const at = (v: unknown) => {
    const r = parseStack(file({ plan: v }), 's1')
    if (r.state !== 'used') throw new Error('not used')
    return r.fields
  }
  expect(at('.alfred/docs/work/plans/waste-bin/').plan).toBe('.alfred/docs/work/plans/waste-bin')
  expect(at('.alfred/docs/work/plans/waste-bin').plan).toBe('.alfred/docs/work/plans/waste-bin')
  expect(at(null)).toMatchObject({ plan: null, ignoredFields: [] })
  expect(parseStack(file(), 's1')).toMatchObject({ fields: { plan: null, ignoredFields: [] } })
  for (const bad of ['/abs/plans/x/', '../x/', 'a/../../x', 'a\\b', 'C:/x', '', '/', 'a//b', 'a/./b', 'a\nb', 42, {}, ['a']]) {
    expect(at(bad)).toMatchObject({ plan: null, ignoredFields: ['plan'], fullContext: 'fresh-session' })
  }
  expect(at('x'.repeat(301))).toMatchObject({ plan: null, ignoredFields: ['plan'] })
})

// The scoring end (the user, 2026-12-13): the stack's scorer object may carry `end: 'level'` and `stall`, next to on, level
// and rounds. Only `end: 'level'` with a whole stall from 1 to 10 gives level mode; anything else is rounds mode, as the
// stack's own modes line reads it.
const scorerOf = (scorer: unknown) => {
  const r = parseStack(file({ scorer }), 's1')
  if (r.state !== 'used') throw new Error('not used')
  return r.fields
}

test("the scorer's end level with a good stall reads as level mode", () => {
  expect(scorerOf({ on: true, level: 90, rounds: 3, end: 'level', stall: 4 })).toMatchObject({ scorer: { on: true, level: 90, rounds: 3, end: 'level', stall: 4 }, ignoredFields: [] })
  for (const stall of [1, 10]) expect(scorerOf({ on: true, level: 90, rounds: 3, end: 'level', stall }).scorer).toMatchObject({ end: 'level', stall })
})

test('a scorer with no end, or end rounds, stays valid and reads as rounds mode, whatever its stall', () => {
  expect(scorerOf({ on: true, level: 80, rounds: 3 })).toMatchObject({ scorer: { end: 'rounds', stall: null }, ignoredFields: [] })
  expect(scorerOf({ on: true, level: 80, rounds: 3, end: 'rounds', stall: 4 })).toMatchObject({ scorer: { end: 'rounds', stall: null }, ignoredFields: [] })
})

test("a bad end or stall gives rounds mode and does not make the scorer bad", () => {
  for (const [end, stall] of [['level', 'x'], ['level', 0], ['level', 11], ['level', 2.5], ['level', null], ['level', undefined], ['LEVEL', 3], ['forever', 3], [true, 3], [null, 3]]) {
    const fields = scorerOf({ on: true, level: 90, rounds: 3, end, stall })
    expect(fields.scorer).toEqual({ on: true, level: 90, rounds: 3, end: 'rounds', stall: null })
    expect(fields.ignoredFields).toEqual([])
  }
})

test('a bad level or rounds still makes the scorer bad, in level mode too', () => {
  for (const bad of [{ level: 0, rounds: 3 }, { level: 90, rounds: 11 }]) {
    expect(scorerOf({ on: true, ...bad, end: 'level', stall: 3 })).toMatchObject({ scorer: null, ignoredFields: ['scorer'] })
  }
})

test('the diagnostics modes line says level mode as ∞ with its stall, and rounds mode as before', () => {
  const opts = { prompt: null, runway: null, sessionModel: null, columns: 120 }
  const modes = (scorer: Stack['scorer']): string | undefined => stackLines({ ...STACK, autoRun: null, scorer }, opts).map(text).find(line => line.startsWith('scoring'))
  expect(modes({ on: true, level: 90, rounds: 3, end: 'level', stall: 3 })).toBe('scoring on (level 90, ∞, stall 3)')
  expect(modes({ on: true, level: 90, rounds: 3, end: 'rounds', stall: null })).toBe('scoring on (level 90, 3 rounds)')
  expect(modes({ on: true, level: 90, rounds: 1, end: 'rounds', stall: null })).toBe('scoring on (level 90, 1 round)')
  expect(modes({ on: false, level: 90, rounds: 3, end: 'level', stall: 3 })).toBe('scoring off')
})

test('the ∞ sign is one column wide', () => {
  expect(widthOf([{ text: '∞' }])).toBe(1)
  expect(widthOf([{ text: 'scoring 90 ∞ (stall 3)' }])).toBe('scoring 90 ∞ (stall 3)'.length)
})
