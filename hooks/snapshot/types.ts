// The values the band and the inspect pane both read from the session, once per draw
import type { AgentRow } from '../agents/types'
import type { Cache } from '../cache/types'
import type { Handoff } from '../handoff/types'
import type { KitState } from '../kit/types'
import type { PlanDrawing } from '../plan/types'
import type { RecLevel } from '../rec/types'
import type { Session, Live, Pace, Totals, Turn, Usage } from '../session/types'
import type { Runway, Stack } from '../stack/types'
import type { Failure, ToolStat } from '../tools/types'

// `rec`: REC's level and how many private words it hides; `runway` and `forecast`: worked out from the stack, usage and
// handoff read beside them
export interface Snapshot {
  now: number
  live: Live
  usage: Usage
  session: Session
  turns: Turn[]
  pace: Pace
  totals: Totals
  stats: Record<string, ToolStat>
  failures: Failure[]
  agents: AgentRow[]
  cache: Cache
  drawing: PlanDrawing
  scoreLevel: number | null
  rec: { level: RecLevel; words: number }
  handoff: Handoff
  stack: Stack
  runway: Runway | null
  forecast: { at: number; label: string }
  kit: KitState
}
