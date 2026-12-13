// claude-kit's settings file, as the mod reads it
import type { KitState, KitValues, ScoringEnd } from '../../types'
export type { KitState, KitValues, ScoringEnd }

// How the kit's scoring ends, with the number its end carries: the rounds, or the stall of the until-level mode
export type KitScoringEnd = { end: 'rounds'; rounds: number } | { end: 'level'; stall: number }
