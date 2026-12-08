import type { EngineInterface } from 'claude-code'
import type { Snapshot } from './types'
import { readAgents } from '../agents/effects'
import { readCache } from '../cache/effects'
import { readHandoff } from '../handoff/effects'
import { forecastTargetOf } from '../handoff/handoff'
import { readKit, readKitScoreLevel } from '../kit/effects'
import { readPlanDrawing } from '../plan/effects'
import { readRec } from '../rec/effects'
import { recSummary } from '../rec/rec'
import { readLive, readPace, readSession, readTick, readTotals, readTurns, readUsage } from '../session/effects'
import { readScoreLevel, readStack } from '../stack/effects'
import { runwayOf } from '../stack/stack'
import { readFailures, readStats } from '../tools/effects'

async function readLevel($: EngineInterface): Promise<number | null> {
  return (await readScoreLevel($)) ?? (await readKitScoreLevel($))
}

// What the band and the inspect pane both draw from, each value read once. The tick is read first, so the running
// times redraw each second while a turn runs; every read after `now` is independent of the others and runs with them,
// and the runway and the forecast are worked out from what they read.
export async function readSnapshot($: EngineInterface): Promise<Snapshot> {
  await readTick($)
  const now = await $.clock.now()
  const [live, usage, session, turns, pace, totals, stats, failures, agents, cache, drawing, scoreLevel, rec, handoff, stack, kit] = await Promise.all([
    readLive($), readUsage($), readSession($), readTurns($), readPace($), readTotals($), readStats($), readFailures($),
    readAgents($), readCache($), readPlanDrawing($, now), readLevel($), readRec($), readHandoff($), readStack($), readKit($),
  ])
  const runway = runwayOf(stack, usage, session.model)
  return {
    now, live, usage, session, turns, pace, totals, stats, failures, agents, cache, drawing, scoreLevel,
    rec: recSummary(rec), handoff, stack, runway, forecast: forecastTargetOf(handoff, usage, runway), kit,
  }
}
