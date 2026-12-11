// The plan's types: plans, scores, step times and the drawn plan
import type { EngineInterface } from 'claude-code'
import type { Outcome } from '../tools/types'
import type { Credit, Finding, Plan, PlanChange, PlanStep, Plans, ScoreRound, Scores, Severity, Slice, StepStatus, StepTime, TaskItem, Watched } from '../../types'
export type { Credit, Finding, Plan, PlanChange, PlanStep, Plans, ScoreRound, Scores, Severity, Slice, StepStatus, StepTime, TaskItem, Watched }

// Where the plan and score files live: the value of the `plansFolder` setting
export type PlansFolder = 'default' | '.alfred' | '.alfred-mods'

// Where the plan row reads plans from: the plan and score files' roots, every plan folder of Alfred Code's, and the one
// its status file names
export type PlanSources = { fileRoots: readonly string[]; isEveryAlfredPlan: boolean; isAlfredNamed: boolean }

// A file `/alfred-mods:update` copied: the source's mtimeMs, and the copy's own mtimeMs and size as the update saw them
export type Moved = { path: string; mtimeMs: number; copyMtimeMs: number; copySize: number }

export type StepRow = { step: PlanStep; actualMs: number; forecastMs: number | null; isShared: boolean; notes: string[] }

export type PlanView = {
  title: string; finished: number; total: number; percent: number
  running: StepRow[]; next: StepRow | null; lastFinished: StepRow | null; rows: StepRow[]
  workedMs: number; overheadMs: number; leftMs: number; totalMs: number
  ratio: number; isCalibrated: boolean; unestimated: number; isFinished: boolean; staleMs: number | null; planNotes: string[]
  // Alfred Code's plan before its approval
  isAwaiting: boolean
  // The estimates of the steps not skipped, summed; null where none has one, and always for the task list
  estMs: number | null
  // The task list's done count once 3 or more are done, the mean its open rows forecast; null for a plan file
  meanDone: number | null
}

// `shown`: the round whose total is the score, the released one when the writer names it, else the newest;
// `isGrading`: Alfred Code's grading still runs, so that total may change
export type ScoresView = {
  scale: number; totals: { round: number; total: number }[]; delta: number | null
  shown: { round: number; total: number }; isGrading: boolean
  // Alfred Code withheld the plan: its newest score shows, marked withheld
  isWithheld?: boolean
  criteria: { name: string; prev: number | null; last: number }[]
  severities: { severity: Severity; prev: number; last: number }[]
  fixed: Finding[]; improved: Finding[]; open: Finding[]; hasStatus: boolean
}

export type NamedStep = { plan: string | null; task: string | null }

export type CloseTarget = { steps: string[]; isShared: boolean } | 'overhead' | null

// The store keys a loop's span is split among, equally; none: the span is taken and goes nowhere, or to the task list
export type SliceClose = { loop: string; keys: string[]; isShared: boolean }

export type TimeEntries = Record<string, unknown>

// A settled call, for the person's wait inside it
export type CallWait = { tool: string; ms: number; isMain: boolean; isAsked: boolean; outcome: Outcome | null; durationMs: number | null }

// What the band and the Plan tab draw of the plans (Decisions 5, 7, 18): the tab the shown plan or task list, the
// band the one this session's time goes to, only while it runs or for 10 minutes after it finished this session;
// their scores, else the newest; the rest
export type PlanDrawing = {
  shown: PlanView | null; band: PlanView | null; invalid: boolean; scores: ScoresView | null; score: ScoresView | null
  isPlanScore: boolean; others: string[]; otherScores: string[]; updatedAt: number | null
}

// What `$.fs.list` answers for one folder
export type FolderEntries = Awaited<ReturnType<EngineInterface['fs']['list']>>

// One `*.json` file a plan or scores folder lists
export type Listed = { name: string; mtimeMs: number; size: number; path: string }
