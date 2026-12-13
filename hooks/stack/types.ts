// Alfred Code's status file, as the mod reads it
import type { FullContext, ScoringEnd, Stack, StackAutoCompact, StackScorer } from '../../types'
export type { FullContext, ScoringEnd, Stack, StackAutoCompact, StackScorer }

type StackFields = Omit<Stack, 'state' | 'reason' | 'hasPrompt' | 'readAt'>

// What one read of the status file found, which a read's follow-up gets
export interface StatusRead { exists: boolean; text: string | null; id: string; inWindow: boolean }

export type StackRead = { state: 'ignored'; reason: string } | { state: 'used'; fields: StackFields; prompt: string | null }

// The context against the stack's resume trigger (spec 'The runway'): `percent` rounded down, past 100 past the
// trigger; `at`, the trigger over the session's window, which the forecast counts turns to, or null when unknown
export type Runway = { percent: number; resumeAt: number; at: number | null }
