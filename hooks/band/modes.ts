// The band's modes lines (the user, 2026-11-25): 'alfred-code: auto-run · auto-compact 400k · scoring 90 3' from Alfred
// Code's status file and 'claude-kit: auto-run · scoring 90 3' from claude-kit's settings file, each with its own values.
// Scoring that runs until the level reads 'scoring 90 ∞ (stall 3)' instead, and 'scoring 90 ∞' where the line has no room
// (the user, 2026-12-13). Pure: values in, lines out.
import { tokensText, widthOf } from '../core/format'
import type { Line, Seg } from '../core/types'
import { isKitOn, kitPassScore, kitScoringEnd } from '../kit/kit'
import { KIT_MODEL_ROLES, KIT_NAMES, SCORING_END, SCORING_END_WORDS } from '../kit/constants'
import type { KitState } from '../kit/types'
import type { ScoringEnd, Stack } from '../stack/types'
import { MODE_WORDS, MODELS_JOIN, MODES_JOIN } from './constants'

// One mode on the line: its text, and the short text it falls back to before any mode is dropped
interface ModeItem { seg: Seg; short?: Seg }

const plain = (seg: Seg): ModeItem => ({ seg })

// The scoring item: the level, then the rounds, or in the until-level mode ∞ with its stall, short of room ∞ alone
function scoringItem(level: number, end: ScoringEnd, count: number): ModeItem {
  const head = `${MODE_WORDS.scoring} ${level}`
  if (end !== SCORING_END.level) return plain({ text: `${head} ${count}` })
  const infinity = `${head} ${SCORING_END_WORDS.infinity}`
  return { seg: { text: `${infinity} (${SCORING_END_WORDS.stall} ${count})` }, short: { text: infinity } }
}

// Alfred Code's modes on, in their order, from its status file alone: auto-run, auto-compact with Claude Code's
// compaction point where the file names it, and scoring with its level and its end - the rounds, or ∞ with its stall - as the
// status file gives them
function alfredItems(stack: Stack | null): ModeItem[] {
  const used = stack !== null && stack.state === 'used' ? stack : null
  if (used === null) return []
  const items: ModeItem[] = []
  if (used.autoRun === true) items.push(plain({ text: MODE_WORDS.autoRun, tone: 'warn' }))
  if (used.autoCompact?.on === true) {
    const at = used.autoCompact.at
    items.push(plain({ text: at === null ? MODE_WORDS.autoCompact : `${MODE_WORDS.autoCompact} ${tokensText(at)}` }))
  }
  if (used.scorer?.on === true) {
    const { level, end, rounds, stall } = used.scorer
    items.push(scoringItem(level, end, end === SCORING_END.level ? (stall ?? 0) : rounds))
  }
  return items
}

// claude-kit's modes on, from its settings file alone: auto-run, and scoring with its pass score and its end - the
// `scoringRounds`, or in the until-level mode the `scoringStall` (3 where the file sets none)
function kitItems(kit: KitState | null): ModeItem[] {
  const values = kit?.values ?? null
  if (values === null) return []
  const items: ModeItem[] = []
  if (isKitOn(values, KIT_NAMES.autoRun)) items.push(plain({ text: MODE_WORDS.autoRun, tone: 'warn' }))
  if (isKitOn(values, KIT_NAMES.scoring)) {
    const pass = kitPassScore(values)
    const scoring = kitScoringEnd(values)
    items.push(pass === null ? plain({ text: MODE_WORDS.scoring }) : scoringItem(pass, scoring.end, scoring.end === SCORING_END.level ? scoring.stall : scoring.rounds))
  }
  return items
}

// The items joined, within the width. Where the line would pass it, each item with a short text takes it before the last
// item goes; then the last goes first. Empty with none. `forms` says which forms to try, in order: false the full text,
// true the short text where an item has one.
function fittingLine(items: ModeItem[], separator: string, columns: number, forms: readonly boolean[] = [false, true]): Line {
  const join = (count: number, isShort: boolean): Line => items.slice(0, count).flatMap(({ seg, short }, i) => {
    const item = isShort ? (short ?? seg) : seg
    return i === 0 ? [item] : [{ text: separator, tone: 'dim' as const }, item]
  })
  for (let count = items.length; count > 0; count--) {
    for (const isShort of forms) {
      const line = join(count, isShort)
      if (widthOf(line) <= columns) return line
    }
  }
  return []
}

// Alfred Code's modes on, within the band's width
export function alfredModesLine(stack: Stack | null, columns: number): Line {
  return fittingLine(alfredItems(stack), MODES_JOIN, columns)
}

// claude-kit's modes on, within the band's width
export function kitModesLine(kit: KitState | null, columns: number): Line {
  return fittingLine(kitItems(kit), MODES_JOIN, columns)
}

// The same two lines with every mode in its short text, for the joined line that shares one row between the sources
export function alfredModesShortLine(stack: Stack | null, columns: number): Line {
  return fittingLine(alfredItems(stack), MODES_JOIN, columns, [true])
}

export function kitModesShortLine(kit: KitState | null, columns: number): Line {
  return fittingLine(kitItems(kit), MODES_JOIN, columns, [true])
}

// The model claude-kit's settings file names for each role, within the band's width
export function modelsLine(kit: KitState | null, columns: number): Line {
  const values = kit?.values ?? null
  const items = values === null ? [] : KIT_MODEL_ROLES.flatMap(([role, name]): ModeItem[] => {
    const model = values[name]
    return model === undefined ? [] : [plain({ text: `${role} ${model}`, tone: 'dim' })]
  })
  return fittingLine(items, MODELS_JOIN, columns)
}
