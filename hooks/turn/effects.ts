// The turn's flow: the handlers whose work reaches several features - the turn's start, step and end, a measure, a
// prompt and an agent's spawn. Each keeps the order it had when session or agents held it. It owns no atom and no
// module memory: session and agents keep the state and offer the writers this calls.
import type { EngineInterface } from 'claude-code'
import type { Pending, HookInput, HookNext } from '../core/types'
import type { ToolCall } from '../tools/types'
import { fingerprint } from '../core/format'
import { stepMarkOf, statusAt } from '../agents/agents'
import { AGENT_REPORT_MAX } from '../session/constants'
import {
  addStepTotals, addTurnTotals, addWaitingPrompt, endMainTurn, recordMeasure, refreshUsageMidTurn, setStepModel, settleWaitingPrompt,
  startMainTurn, takeWaitingPrompt,
} from '../session/effects'
import { claimLoop, finishLoop, readAgents, readLoops, recordSpawn, trackAgentStep, updateAgentRow } from '../agents/effects'
import { addStepMark, closeLoopSlices, openLoopSlice, schedulePlanReload } from '../plan/effects'
import { addCacheRequest, armCacheToast, readCacheConfig } from '../cache/effects'
import { stepHandoff } from '../handoff/effects'
import { giveBackRecNote, takeRecNote } from '../rec/effects'
import { followConversation } from '../lifecycle/effects'
import { endTurnRecord, startTurnRecord } from '../prompt/effects'
import { refreshAccount } from '../account/effects'
import { refreshKit } from '../kit/effects'
import { syncStatusLine } from '../statusline/effects'

export async function trackTurnStart($: EngineInterface, e: HookInput<'turn.start'>, next: HookNext<'turn.start'>) {
  const now = await $.clock.now()
  // An agent's turn can start before its spawn resolves: its slice opens either way
  await openLoopSlice($, e.agentId ?? 'main', now)
  if (e.agentId !== undefined) {
    await updateAgentRow($, e.agentId, agentRow => ({ ...agentRow, status: 'running', endedAt: null }))
    const row = (await readAgents($)).find(agentRow => agentRow.id === e.agentId)
    if (row !== undefined) await addStepMark($, stepMarkOf(row))
  }
  if (e.agentId === undefined) {
    // The turn answers the waiting prompt with its text; the prompts waiting before it never started a turn
    const promptAt = await takeWaitingPrompt($, e.text)
    await startTurnRecord($, e.text.length, now)
    await startMainTurn($, e.turnId, now, promptAt)
  }
  return next(e)
}

export async function* trackTurnStep($: EngineInterface, e: HookInput<'turn.step'>, next: HookNext<'turn.step'>, pending: Pending) {
  if (e.agentId !== undefined) {
    const step = yield* next(e)
    try {
      await trackAgentStep($, e, step)
    } catch {
      // The row's figures are lost; the step itself stands
    }
    return step
  }
  let startedAt: number | null = null
  try {
    startedAt = await $.clock.now()
  } catch {
    // A step with no start time streams with no timing
  }
  // Before the request goes, so the band names its model and effort while it runs
  try {
    await setStepModel($, e.model, e.effort === undefined ? null : String(e.effort))
  } catch {
    // The band keeps the last model and effort; the step itself goes on
  }
  const step = yield* next(e)
  try {
    const output = step.usage?.output_tokens
    if (output !== undefined && startedAt !== null) {
      const ms = (await $.clock.now()) - startedAt
      await addStepTotals($, output, ms)
    }
    const stepUsage = step.usage
    const at = startedAt
    if (stepUsage !== null && at !== null && stepUsage.input_tokens + stepUsage.cache_read_input_tokens + stepUsage.cache_creation_input_tokens > 0) {
      await addCacheRequest($, stepUsage, at)
      await armCacheToast($, pending)
    }
  } catch {
    // The step's figures are lost; the step itself stands
  }
  try {
    await refreshUsageMidTurn($)
    await syncStatusLine($)
  } catch {
    // The band keeps its last figures; the step itself stands
  }
  return step
}

export async function trackTurnEnd($: EngineInterface, e: HookInput<'turn.complete'>, next: HookNext<'turn.complete'>, pending: Pending) {
  let done: Awaited<ReturnType<typeof next>>
  try {
    done = await next(e)
  } finally {
    // Before anything else can throw, so a failed hook beneath never leaves the main turn open
    if (e.agentId === undefined) endTurnRecord()
  }
  await closeLoopSlices($, pending, [e.agentId ?? 'main'], await $.clock.now(), false)
  if (e.agentId !== undefined && !(await readAgents($)).some(agentRow => agentRow.id === e.agentId)) {
    const id = e.agentId
    if ((await readLoops($)).some(loop => loop.id === id)) await finishLoop($, id)
    return done
  }
  if (e.agentId !== undefined) {
    const now = await $.clock.now()
    const reason = e.reason
    const answer = e.answer
    await updateAgentRow($, e.agentId, row => ({
      ...row, status: statusAt(reason, row.isTeammate), endedAt: now, report: answer === '' ? row.report : answer.slice(0, AGENT_REPORT_MAX),
    }))
  }
  const turnUsage = e.usage
  if (turnUsage !== undefined) await addTurnTotals($, turnUsage)
  if (e.agentId === undefined) {
    const tokensIn = turnUsage === undefined ? 0 : turnUsage.input_tokens + turnUsage.cache_read_input_tokens + turnUsage.cache_creation_input_tokens
    await endMainTurn($, e.turnId, e.durationMs, e.reason, { tokensIn, tokensOut: turnUsage?.output_tokens ?? 0 })
    await readCacheConfig($)
    await armCacheToast($, pending)
    schedulePlanReload($, pending)
    // Off the hook: the config and kit reads wait for the clock's next turn
    $.clock.after(0, () => {
      refreshAccount($, false).catch(() => undefined)
      refreshKit($).catch(() => undefined)
    })
  }
  return done
}

export async function trackMeasure($: EngineInterface, e: HookInput<'session.measure'>, next: HookNext<'session.measure'>) {
  const measured = await next(e)
  await recordMeasure($, e, await $.clock.now())
  await stepHandoff($, e.context.tokens, e.context.window)
  await syncStatusLine($)
  return measured
}

export async function trackPrompt($: EngineInterface, e: HookInput<'prompt.submit'>, next: HookNext<'prompt.submit'>, calls: Map<string, ToolCall>, pending: Pending) {
  // A conversation no classic.SessionStart reported starts over before its first prompt, which carries REC's note
  // even when the start-over fails
  await followConversation($, 'prompt', calls, pending).catch(() => undefined)
  if (e.origin.kind !== 'composer' && e.origin.kind !== 'bridge') return next(e)
  const at = await $.clock.now()
  const key = fingerprint(e.text)
  await addWaitingPrompt($, at, key)
  const taken = takeRecNote()
  // A plugin beneath that throws, or drops the prompt, leaves the note unread: it goes back to be sent with the next one
  let entered: Awaited<ReturnType<typeof next>>
  try {
    entered = await next(taken === null ? e : { ...e, context: [...(e.context ?? []), taken.text] })
  } catch (error) {
    if (taken !== null) giveBackRecNote(taken)
    throw error
  }
  if (entered.drop !== undefined && taken !== null) giveBackRecNote(taken)
  const settled = entered.drop === undefined ? fingerprint(entered.text) : null
  if (settled !== key) await settleWaitingPrompt($, at, key, settled)
  return entered
}

export async function trackSpawn($: EngineInterface, e: HookInput<'agent.spawn'>, next: HookNext<'agent.spawn'>) {
  const spawned = await next(e)
  if (spawned.deny !== undefined) return spawned
  const row = await recordSpawn($, e, spawned)
  if (row !== null) {
    await addStepMark($, stepMarkOf(row))
    await claimLoop($, row.id)
  }
  return spawned
}
