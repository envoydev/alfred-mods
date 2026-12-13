import { expect, test } from 'claude-code/testing'

import { kitPassScore, parseKitSettings } from '../../hooks/kit/kit'
import { kitLines } from '../../hooks/kit/kitlines'
import { scoreSeg } from '../../hooks/plan/planlines'
import { lineText } from '../kit'
import type { Line, Seg } from '../../hooks/core/types'
import type { KitState } from '../../hooks/kit/types'
import type { ScoresView } from '../../hooks/plan/types'
import { KIT_VALUES } from './settings'

const kitOf = (values: Record<string, string | number> = KIT_VALUES): KitState => ({ values })
const NO_KIT: KitState = { values: null }

const text = (line: readonly Seg[]): string => lineText(line, true)
const texts = (lines: Line[]): string[] => lines.map(text)

const view = (total: number): ScoresView => ({
  scale: 100, totals: [{ round: 1, total }], delta: null, shown: { round: 1, total }, isGrading: false, criteria: [], severities: [],
  fixed: [], improved: [], open: [], hasStatus: false,
})

test("the score takes the kit's pass level: ok at or over it, warn under it", () => {
  const level = kitPassScore(KIT_VALUES)
  expect(level).toBe(90)
  expect(scoreSeg(view(91), level)[0]).toMatchObject({ text: 'score 91', tone: 'ok' })
  expect(scoreSeg(view(85), level)[0]).toMatchObject({ text: 'score 85', tone: 'warn' })
})

test('the score takes whichever level it is given: ok at 80 and warn at 90 for a total of 85', () => {
  expect(scoreSeg(view(85), 80)[0]).toMatchObject({ tone: 'ok' })
  expect(scoreSeg(view(85), 90)[0]).toMatchObject({ tone: 'warn' })
})

test('no kit data draws no CLAUDE-KIT section', () => {
  expect(kitLines(NO_KIT, 120)).toEqual([])
  expect(kitLines(kitOf({}), 120)).toEqual([])
})

test('the CLAUDE-KIT section carries auto-run and scoring with its file, the pass score and rounds on the scoring row, and the models', () => {
  const lines = kitLines(kitOf(), 120)
  expect(lines[0]).toEqual([{ text: 'CLAUDE-KIT', bold: true }])
  expect(texts(lines.slice(1))).toEqual([
    'auto-run on · from .claude/kit/settings.json',
    'scoring on · pass 90 · rounds 3 · from .claude/kit/settings.json',
    'models: plan opus · audit opus · review opus · implement sonnet · search haiku',
  ])
})

test('a name the file does not set has no row, a model may be absent, and the pass score shows only while scoring is on', () => {
  expect(texts(kitLines(kitOf({ scoring: 'off', passScore: 90, planModel: 'opus', searchModel: 'haiku' }), 120).slice(1))).toEqual([
    'scoring off · from .claude/kit/settings.json', 'models: plan opus · search haiku',
  ])
  expect(texts(kitLines(kitOf({ autoRun: 'off' }), 120).slice(1))).toEqual(['auto-run off · from .claude/kit/settings.json'])
})

test('the scoring row shows the rounds the file sets, or the defaults where the file sets none', () => {
  expect(texts(kitLines(kitOf({ scoring: 'on', passScore: 85, scoringRounds: 5 }), 120).slice(1))).toEqual(['scoring on · pass 85 · rounds 5 · from .claude/kit/settings.json'])
  expect(texts(kitLines(kitOf({ scoring: 'on', passScore: 85 }), 120).slice(1))).toEqual(['scoring on · pass 85 · rounds 3 · from .claude/kit/settings.json'])
  expect(texts(kitLines(kitOf({ scoring: 'on' }), 120).slice(1))).toEqual(['scoring on · rounds 3 · from .claude/kit/settings.json'])
})

test('in level mode the scoring row reads ∞ with its stall, 3 where the file sets none', () => {
  expect(texts(kitLines(kitOf({ scoring: 'on', passScore: 90, scoringEnd: 'level', scoringRounds: 6, scoringStall: 4 }), 120).slice(1))).toEqual(['scoring on · pass 90 · ∞ (stall 4) · from .claude/kit/settings.json'])
  expect(texts(kitLines(kitOf({ scoring: 'on', passScore: 90, scoringEnd: 'level' }), 120).slice(1))).toEqual(['scoring on · pass 90 · ∞ (stall 3) · from .claude/kit/settings.json'])
})

test('scoring off shows no end on the row', () => {
  expect(texts(kitLines(kitOf({ scoring: 'off', scoringEnd: 'level', scoringRounds: 5 }), 120).slice(1))).toEqual(['scoring off · from .claude/kit/settings.json'])
})

test('auto_approve and autoApprove have no row, whatever the file says', () => {
  const values = parseKitSettings('{"autoRun":"on","auto_approve":"on","autoApprove":"on"}') ?? {}
  expect(texts(kitLines(kitOf(values), 120).slice(1))).toEqual(['auto-run on · from .claude/kit/settings.json'])
})

test('a garbage scoring end with scoring on shows the defaults on the row: rounds 3', () => {
  const values = parseKitSettings('{"scoring":"on","passScore":90,"scoringEnd":"forever","scoringRounds":"3x","scoringStall":-1}') ?? {}
  expect(texts(kitLines(kitOf(values), 120).slice(1))).toEqual(['scoring on · pass 90 · rounds 3 · from .claude/kit/settings.json'])
  const upper = parseKitSettings('{"scoring":"on","passScore":90,"scoringEnd":"LEVEL","scoringStall":5}') ?? {}
  expect(texts(kitLines(kitOf(upper), 120).slice(1))).toEqual(['scoring on · pass 90 · rounds 3 · from .claude/kit/settings.json'])
})
