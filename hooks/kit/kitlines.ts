// The kit's draw: the Now tab's CLAUDE-KIT section. Pure: values in, lines out.
import { fitLine } from '../core/format'
import type { Line } from '../core/types'
import type { KitState } from './types'
import { KIT_FILE, KIT_MODEL_ROLES, KIT_NAMES, KIT_ON, KIT_SECTION_HEAD, KIT_SETTING_ROWS, SCORING_END_WORDS } from './constants'
import { kitPassScore, kitScoringEnd } from './kit'
import type { KitValues } from './types'

// The scoring end as the Now tab words it: 'rounds 3', or '∞ (stall 3)' in the until-level mode
function scoringEndText(values: KitValues): string {
  const scoring = kitScoringEnd(values)
  return scoring.end === 'level' ? `${SCORING_END_WORDS.infinity} (${SCORING_END_WORDS.stall} ${scoring.stall})` : `${SCORING_END_WORDS.rounds} ${scoring.rounds}`
}

// The Now tab's CLAUDE-KIT section: auto-run and scoring as the file sets them with their value and the file, the pass
// score and the scoring end on the scoring row while it is on, and the models. Nothing with no kit data, or none of the
// names set.
export function kitLines(kit: KitState, columns: number): Line[] {
  const values = kit.values
  if (values === null) return []
  const row = (text: string): Line => [{ text: fitLine(text, columns) }]
  const out: Line[] = []
  for (const [label, name] of KIT_SETTING_ROWS) {
    const value = values[name]
    if (value === undefined) continue
    const isScoringOn = name === KIT_NAMES.scoring && value === KIT_ON
    const pass = isScoringOn ? kitPassScore(values) : null
    const end = isScoringOn ? ` · ${scoringEndText(values)}` : ''
    out.push(row(`${label} ${value}${pass === null ? '' : ` · pass ${pass}`}${end} · from ${KIT_FILE}`))
  }
  const models = KIT_MODEL_ROLES.flatMap(([role, name]) => {
    const value = values[name]
    return value === undefined ? [] : [`${role} ${value}`]
  })
  if (models.length > 0) out.push(row(`models: ${models.join(' · ')}`))
  return out.length === 0 ? [] : [[{ text: KIT_SECTION_HEAD, bold: true }], ...out]
}
