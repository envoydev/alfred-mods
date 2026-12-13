// Reads claude-kit's settings file. Pure: text in, values out.
import { isRecord } from '../core/guards'
import { withoutTrailingSeparators } from '../core/folders'
import type { KitScoringEnd, KitValues } from './types'
import {
  KIT_FILE, KIT_FILE_MAX_CHARS, KIT_MODEL_NAMES, KIT_MODEL_ROLES, KIT_NAMES, KIT_OFF, KIT_OLD_NAMES, KIT_ON, KIT_SCORING_ROUNDS, KIT_SCORING_STALL, KIT_SWITCH_NAMES,
  PASS_SCORE_MAX, PASS_SCORE_MIN, SCORING_COUNT_MAX, SCORING_COUNT_MIN, SCORING_END, WHOLE_NUMBER,
} from './constants'

// Where the file is: under the session's root. A trailing separator of the root goes; the rest of the path stays as the
// host spells it.
export const kitPathOf = (root: string): string => `${withoutTrailingSeparators(root)}/${KIT_FILE}`

// A whole number in a range as the kit takes it, written as a JSON number or a string of digits
function wholeOf(value: unknown, min: number, max: number): number | null {
  const count = typeof value === 'number' ? value : typeof value === 'string' && WHOLE_NUMBER.test(value) ? Number(value) : 0
  return Number.isInteger(count) && count >= min && count <= max ? count : null
}

// What a name's value reads as, or null where it is not one the name takes
function valueOf(name: string, value: unknown): string | number | null {
  if (KIT_SWITCH_NAMES.includes(name)) return value === KIT_ON || value === KIT_OFF ? value : null
  if (name === KIT_NAMES.passScore) return wholeOf(value, PASS_SCORE_MIN, PASS_SCORE_MAX)
  if (name === KIT_NAMES.scoringRounds || name === KIT_NAMES.scoringStall) return wholeOf(value, SCORING_COUNT_MIN, SCORING_COUNT_MAX)
  if (name === KIT_NAMES.scoringEnd) return value === SCORING_END.rounds || value === SCORING_END.level ? value : null
  return typeof value === 'string' && KIT_MODEL_NAMES.includes(value) ? value : null
}

const KNOWN_NAMES: readonly string[] = [
  ...KIT_SWITCH_NAMES, KIT_NAMES.passScore, KIT_NAMES.scoringEnd, KIT_NAMES.scoringRounds, KIT_NAMES.scoringStall, ...KIT_MODEL_ROLES.map(([, name]) => name),
]

// The values of the names the mod knows, each only when its own value is good; a name it does not know is ignored. A
// renamed key is read under its new name, and under its old name only where the new name is absent from the file, as the
// kit's own migration drops the old key whenever the new one is present: a new name with a bad value gives no value. The
// values are keyed by the new names alone. Null where the text is no kit data: over the size cap, not JSON, or not one
// object. Only a known name is ever read, so a name such as `__proto__` is never looked at.
export function parseKitSettings(text: string): KitValues | null {
  if (text.length > KIT_FILE_MAX_CHARS) return null
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    return null
  }
  if (!isRecord(parsed)) return null
  const values: KitValues = {}
  for (const name of KNOWN_NAMES) {
    const old = KIT_OLD_NAMES[name]
    const spelling = Object.hasOwn(parsed, name) || old === undefined ? name : old
    if (!Object.hasOwn(parsed, spelling)) continue
    const value = valueOf(name, parsed[spelling])
    if (value !== null) values[name] = value
  }
  return values
}

export function isKitOn(values: KitValues, name: string): boolean {
  return values[name] === KIT_ON
}

// The pass score while scoring is on
export function kitPassScore(values: KitValues): number | null {
  if (!isKitOn(values, KIT_NAMES.scoring)) return null
  const score = values[KIT_NAMES.passScore]
  return typeof score === 'number' ? score : null
}

// How the kit's scoring ends, from the file's values: the stall in the until-level mode, else the rounds. A key the file
// leaves out, or gives a bad value, reads as its default: rounds, 3 rounds, stall 3.
export function kitScoringEnd(values: KitValues): KitScoringEnd {
  if (values[KIT_NAMES.scoringEnd] === SCORING_END.level) {
    const stall = values[KIT_NAMES.scoringStall]
    return { end: 'level', stall: typeof stall === 'number' ? stall : KIT_SCORING_STALL }
  }
  const rounds = values[KIT_NAMES.scoringRounds]
  return { end: 'rounds', rounds: typeof rounds === 'number' ? rounds : KIT_SCORING_ROUNDS }
}
