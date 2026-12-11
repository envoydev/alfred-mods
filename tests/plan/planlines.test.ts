import { expect, test } from 'claude-code/testing'

import { parseScores, planView, scoresView, taskView } from '../../hooks/plan/plan'
import { planForms, planLine, planLines, planSection, scoresLabel } from '../../hooks/plan/planlines'
import { minutesText, widthOf } from '../../hooks/core/format'
import { FIVE, FIVE_OVERHEAD, FIVE_TIMES, MIN, NOW, SCORES_JSON, planOf } from '../plans'
import { lineText } from '../kit'
import type { Line } from '../../hooks/core/types'
import type { ScoreRound, Scores, TaskItem } from '../../hooks/plan/types'

const text = (line: Line): string => lineText(line).replace(/ +/g, ' ').trim()
const DIR = '.alfred-mods/plans'
const O = { invalid: false, others: [], otherScores: [], updatedAt: null, now: NOW, columns: 120 }
const SCORES = parseScores(SCORES_JSON) as Scores
const withRound = (round: Partial<ScoreRound>): Scores =>
  ({ ...SCORES, rounds: [...SCORES.rounds, { round: 3, at: null, total: 75, criteria: {}, findings: [], ...round }] })

test('with no plan and no task list the tab says so, and shows the newest scores in full', () => {
  const lines = planLines(null, scoresView(SCORES), O, DIR).map(text)
  expect(lines[0]).toBe('No plan file in .alfred-mods/plans/, and no task list this session.')
  expect(lines).toContain('Scores R1 68 → R2 81 ▲13 (scale 100)')
})

test('the empty line names the plans folder it is given', () => {
  expect(text(planLines(null, null, O, '.alfred/alfred-mods/plans')[0] ?? [])).toBe('No plan file in .alfred/alfred-mods/plans/, and no task list this session.')
})

test('under plansFolder default the empty line says no plan file is read', () => {
  expect(text(planLines(null, null, O, null)[0] ?? [])).toBe('No task list this session - plansFolder "default" reads no plan file.')
})

test('a failed, a blocked and a skipped step draw their own glyphs, and a shared step says so', () => {
  const plan = planOf({ S3: 'skipped', S4: 'failed', S5: 'blocked' })
  const v = planView(plan, { ...FIVE_TIMES, S4: { ms: 12 * MIN, isShared: true } }, 0, {}, NOW)
  const lines = planLines(v, null, O, DIR).map(text)
  expect(lines).toContain('– S3 Migration with rollback skipped est 10m')
  expect(lines).toContain('✗ S4 Update interceptor 12m of ≈24m shared est 20m')
  expect(lines).toContain('⊘ S5 E2E tests ≈18m est 15m')
})

test('a falling total, a criterion new this round, the improved list and more than 3 open findings', () => {
  const finding = (id: string, status?: string) => ({ id, text: `finding ${id}`, severity: null, status: status ?? null, by: null })
  const s = scoresView(withRound({
    criteria: { correctness: 70, speed: 60 },
    findings: [finding('F2', 'improved'), ...['F3', 'F4', 'F5', 'F6'].map(id => finding(id))] as ScoreRound['findings'],
  }))
  const lines = planLines(null, s, O, DIR).map(text)
  expect(lines).toContain('Scores R1 68 → R2 81 → R3 75 ▼6 (scale 100)')
  expect(lines).toContain('correctness 80→70 ▼ speed 60 new')
  expect(lines).toContain('improved: F2 finding F2')
  expect(lines).toContain('open: F3 finding F3')
  expect(lines).toContain('F5 finding F5')
  expect(lines).toContain('+1 more')
})

test('other plans and other scores files are listed, an invalid one marked', () => {
  const v = planView(FIVE, FIVE_TIMES, FIVE_OVERHEAD, {}, NOW)
  const lines = planLines(v, null, { ...O, others: ['beta (invalid)', 'gamma'], otherScores: [scoresLabel('reply-7', withRound({ total: 88 }))] }, DIR).map(text)
  expect(lines).toContain('reply-7 (plan) R3 88')
  expect(lines).toContain('Other plans: beta (invalid), gamma /inspect plan <name>')
})

test('steps without an estimate are counted in the header', () => {
  const v = planView(planOf({ S5: { estimateMin: null } }), FIVE_TIMES, FIVE_OVERHEAD, {}, NOW)
  expect(text(planLines(v, null, O, DIR)[0] ?? [])).toBe('Plan · Token refresh 3/5 · est 1h 5m · 1h 12m worked · ≈1h 24m total · ≈12m left (×1.2) · 1 without an estimate')
})

test('a plan line too wide loses its step, then its title is cut', () => {
  const v = planView(FIVE, FIVE_TIMES, FIVE_OVERHEAD, {}, NOW)
  expect(text(planLine(v, 60))).toBe('Token refresh ▰▰▰▱▱ 3/5 · 60% · 1h 12m · ≈30m left')
  expect(text(planLine(v, 45))).toBe('Token r… ▰▰▰▱▱ 3/5 · 60% · 1h 12m · ≈30m left')
})

test('a ratio under 0.1 keeps its first digit rather than reading ×0.0', () => {
  const quick = { S1: { ms: 9000, isShared: false }, S2: { ms: 12_000, isShared: false }, S3: { ms: 6000, isShared: false } }
  expect(text(planLines(planView(FIVE, quick, 0, {}, NOW), null, O, DIR)[0] ?? []).endsWith('(×0.01)')).toBe(true)
})

test('a first round shows its figures, with no change against a round before it', () => {
  const lines = planLines(null, scoresView({ ...SCORES, rounds: SCORES.rounds.slice(0, 1) }), O, DIR).map(text)
  expect(lines).toContain('correctness 70 risk 50 completeness 80')
  expect(lines).toContain('BLOCKER 1')
})

test('in a narrow pane the titles are cut so each step keeps its time and estimate', () => {
  const v = planView(FIVE, FIVE_TIMES, FIVE_OVERHEAD, {}, NOW)
  const rows = planLines(v, null, { ...O, columns: 46 }, DIR).filter(l => /^[✓⟳·] S\d/.test(text(l)))
  expect(rows).toHaveLength(5)
  for (const l of rows) expect(widthOf(l)).toBeLessThanOrEqual(46)
  const steps = rows.map(text)
  expect(steps[1]).toBe('✓ S2 Rotate tokens ✎ done in 24m est 20m')
  expect(steps[2]).toMatch(/^✓ S3 Migration with r… done in 12m est 10m$/)
  expect(steps[3]).toMatch(/^⟳ S4 .* 12m of ≈24m est 20m$/)
})

const S4_ROW = /^⟳ S4 /
const rowOf = (lines: Line[]): Line => lines.find(l => S4_ROW.test(text(l))) ?? []

test('a running step past its forecast says over by, in the warn tone', () => {
  const v = planView(FIVE, { ...FIVE_TIMES, S4: { ms: 30 * MIN, isShared: false } }, FIVE_OVERHEAD, {}, NOW)
  const row = rowOf(planLines(v, null, O, DIR))
  expect(text(row)).toContain('30m of ≈24m · over by 6m')
  expect(row.find(seg => 'text' in seg && seg.text === 'over by 6m')).toEqual({ text: 'over by 6m', tone: 'warn' })
  expect(text(row)).not.toContain('left')
})

test('a shared running step keeps shared before its time left', () => {
  const v = planView(FIVE, { ...FIVE_TIMES, S4: { ms: 12 * MIN, isShared: true } }, FIVE_OVERHEAD, {}, NOW)
  expect(text(rowOf(planLines(v, null, O, DIR)))).toBe('⟳ S4 Update interceptor 12m of ≈24m shared · ≈12m left est 20m')
})

test('the header leaves out est when no step has an estimate', () => {
  const none = planOf(Object.fromEntries(FIVE.steps.map(step => [step.id, { estimateMin: null }])))
  const header = text(planLines(planView(none, FIVE_TIMES, FIVE_OVERHEAD, {}, NOW), null, O, DIR)[0] ?? [])
  expect(header).not.toMatch(/\best \d/)
  expect(header).toBe('Plan · Token refresh 3/5 · 1h 12m worked · 2 without an estimate')
})

test("a finished plan's header gives the estimate", () => {
  const v = planView(planOf({ S4: 'done', S5: 'done' }), FIVE_TIMES, FIVE_OVERHEAD, {}, NOW)
  expect(text(planLines(v, null, O, DIR)[0] ?? [])).toBe(`Plan · Token refresh 5/5 · est 1h 20m · done in ${minutesText(v.workedMs)}`)
})

const item = (id: string, status: TaskItem['status'], minutes = 0): TaskItem => ({ id, subject: `Task ${id}`, status, workedMs: minutes * MIN })

test("the task list's header names the mean", () => {
  const three = taskView([item('1', 'completed', 2), item('2', 'completed', 4), item('3', 'completed', 6), item('4', 'in_progress'), item('5', 'pending')], {})
  const lines = planLines(three, null, O, DIR).map(text)
  expect(lines[0]).toBe('Plan · Tasks 3/5 · 12m worked · ≈20m total · ≈8m left (mean of 3 done)')
  expect(lines[4]).toBe('⟳ 4 Task 4 <1m of ≈4m · ≈4m left')
  expect(lines[5]).toBe('· 5 Task 5 ≈4m')
  const two = taskView([item('1', 'completed', 2), item('2', 'completed', 4), item('3', 'in_progress'), item('4', 'pending'), item('5', 'pending')], {})
  expect(text(planLines(two, null, O, DIR)[0] ?? [])).toBe('Plan · Tasks 2/5')
})

test('planForms gives the whole line with its step, then the whole step-less line, the title never cut', () => {
  const v = planView(planOf({ S4: { title: 'Update the interceptor and every caller of the refresh endpoint' } }), FIVE_TIMES, FIVE_OVERHEAD, {}, NOW)
  const [full, bare] = planForms(v)
  expect(text(full)).toBe('Token refresh ▰▰▰▱▱ 3/5 · 60% · 1h 12m · ≈30m left │ ▶ Update the interceptor and every caller of the refresh endpoint')
  expect(text(bare)).toBe('Token refresh ▰▰▰▱▱ 3/5 · 60% · 1h 12m · ≈30m left')
  expect(planLine(v, widthOf(bare))).toEqual(bare.map((seg, i) => (i === 0 ? { text: 'Token refresh ' } : seg)))
  expect(planLine(v, Infinity)).toEqual(full)
})

const UNWORKED = 'Plan · Token refresh 3/5 · est 1h 20m · <1m worked · ≈35m total · ≈35m left (uncalibrated)'

test('a narrow Plan tab header drops worked, then est, before the time left is cut', () => {
  const v = planView(FIVE, {}, 0, {}, NOW)
  const header = (columns: number): Line => planLines(v, null, { ...O, columns }, DIR)[0] ?? []
  expect(text(header(120))).toBe(UNWORKED)
  expect(text(header(80))).toBe('Plan · Token refresh 3/5 · est 1h 20m · ≈35m total · ≈35m left (uncalibrated)')
  expect(text(header(72))).toBe('Plan · Token refresh 3/5 · ≈35m total · ≈35m left (uncalibrated)')
  expect(widthOf(header(72))).toBeLessThanOrEqual(72)
  expect(text(header(20))).toBe('Plan · Token refresh 3/5 · ≈35m total · ≈35m left (uncalibrated)')
})

test('a running step with no estimate shows its time and no time left', () => {
  const v = planView(planOf({ S4: { estimateMin: null } }), FIVE_TIMES, FIVE_OVERHEAD, {}, NOW)
  expect(text(rowOf(planLines(v, null, O, DIR)))).toBe('⟳ S4 Update interceptor 12m')
})

test('a task list with fewer than 3 done forecasts no row', () => {
  const two = taskView([item('1', 'completed', 2), item('2', 'completed', 4), item('3', 'in_progress'), item('4', 'pending')], {})
  const rows = planLines(two, null, O, DIR).map(text).slice(1)
  expect(rows).toEqual(['✓ 1 Task 1 done in 2m', '✓ 2 Task 2 done in 4m', '⟳ 3 Task 3 <1m', '· 4 Task 4'])
})

test('an all-skipped plan says done in, with no estimate', () => {
  const skipped = planOf(Object.fromEntries(FIVE.steps.map(step => [step.id, 'skipped' as const])))
  expect(text(planLines(planView(skipped, FIVE_TIMES, 0, {}, NOW), null, O, DIR)[0] ?? [])).toBe('Plan · Token refresh 5/5 · done in 1h 6m')
})

test('a task running past the mean says over by, and the header keeps the mean left', () => {
  const v = taskView([item('1', 'completed', 3), item('2', 'completed', 4), item('3', 'completed', 5), item('4', 'in_progress', 10), item('5', 'pending')], {})
  const lines = planLines(v, null, O, DIR).map(text)
  expect(lines[0]).toBe('Plan · Tasks 3/5 · 22m worked · ≈30m total · ≈8m left (mean of 3 done)')
  expect(lines[4]).toBe('⟳ 4 Task 4 10m of ≈4m · over by 6m')
})

test('the Now tab section says over by for a running step past its forecast, with no estimate column', () => {
  const v = planView(FIVE, { ...FIVE_TIMES, S4: { ms: 30 * MIN, isShared: false } }, FIVE_OVERHEAD, {}, NOW)
  expect(planSection(v, 120).map(text)).toEqual(['PLAN Token refresh · 3/5 · ≈18m left of ≈1h 48m', '✓ S3 Migration with rollback done in 12m', '⟳ S4 Update interceptor 30m of ≈24m · over by 6m', '· S5 E2E tests ≈18m'])
})
