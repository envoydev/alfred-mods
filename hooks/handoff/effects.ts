// The handoff folder's $.state atoms, made, read and updated here alone: `claude plugin validate` refuses an atom or a
// ref handed to another module. Change a shape tag when that value's fields change: it declines what an earlier version
// stored, which outlives a reload.
import { atom, read, update } from 'claude-code'
import type { EngineInterface } from 'claude-code'
import type { Handoff, PlanPart, SaveTrigger, SaveInput, SaveResult, ScoresPart } from './types'
import { chosenPlansDir, creditedPlan, scoresView } from '../plan/plan'
import { FILE_PLANS_FOLDER } from '../plan/constants'
import { FOREIGN, HANDOFF_PATH, MARKER, MODES, RESUME_WINDOW_MS, RESUME_PROMPT, TOASTS, gitPart, handoffPercent, handoffText, handoffUsage, isThreshold, nextStep, parseStatus, percentOf, stepUnder, stepsOf } from './handoff'
import { readBreakdown } from '../context/effects'
import { readLive, readSession, readUsage } from '../session/effects'
import { readStack } from '../stack/effects'
import { readStats } from '../tools/effects'
import { readAgents } from '../agents/effects'
import { mask, maskForFile } from '../rec/mask'
import { compactNow } from '../cache/effects'
import type { Pending, MatchedInput } from '../core/types'
import { planViewOf, readPlans, readTasks } from '../plan/effects'
import { runwayOf } from '../stack/stack'
import { clockText, tokensText } from '../core/format'
import { isConfigDirSet, loadSettings, resolvedSettings, writeUserField, settingsInForce } from '../settings/effects'
import { readView } from '../view/effects'
import { toast } from '../core/effects'
import { sourceFileName, sourceLabel } from '../settings/settings'

const INITIAL_HANDOFF: Handoff = {
  mode: 'ask', threshold: 80, compactPoint: null, handledStep: null, isAskUp: false, lastSave: null, stackStatus: { state: 'none', reason: null },
}
const handoffAtom = atom({ plugin: 'alfred-mods', key: 'handoff' } as const, INITIAL_HANDOFF, { shape: 'handoff-2' })
export function readHandoff($: EngineInterface) {
  return read($, handoffAtom)
}
function updateHandoff($: EngineInterface, change: (value: Handoff) => Handoff) {
  return update($, handoffAtom, change)
}
export function resetHandoff($: EngineInterface) {
  return update($, handoffAtom, () => INITIAL_HANDOFF)
}

// F8's memory outside $.state: whether the stack stood F8 down, which outlives a /clear until a read of the new id's
// file says otherwise (the stack writes it in its own SessionStart hook, which may run after the mod's); whether a
// compaction re-arms the steps; the model and window the compaction point was read for; the save running, which a
// second request joins; the step the last save was made at, which c does not save again; and the last save's time,
// which arms the resume prompt and which a /clear does not reset
const handoffMemory = {
  stoodDown: false, rearm: false, pointKey: null as string | null, saving: null as Promise<SaveResult> | null,
  savedStep: null as number | null, armedAt: null as number | null,
  // The reads of the compaction point that gave no breakdown, for one model and window
  pointMiss: { key: null as string | null, count: 0 },
}

// After a compaction that stands
export async function rearmAfterCompaction($: EngineInterface): Promise<void> {
  // F8's next reading sets the handled step to the highest at or under it, so a compaction under the threshold re-arms
  handoffMemory.rearm = true
  await updateHandoff($, current => (current.isAskUp ? { ...current, isAskUp: false } : current))
}

// Only ask mode keeps an ask up: a change to auto or off, here or polled from another session, takes it down
export async function applyHandoffSetting($: EngineInterface): Promise<void> {
  const setting = { mode: settingsInForce().handoff, threshold: settingsInForce().handoffAt }
  await updateHandoff($, current => (current.mode === setting.mode && current.threshold === setting.threshold
    ? current
    : { ...current, ...setting, isAskUp: setting.mode === 'ask' && current.isAskUp }))
}

// The tokens where Claude Code compacts by itself (Decision 12): the breakdown's `autoCompactThreshold`, else the
// window; read at the first reading and again when the model or the window changes. A read with no breakdown, or one
// that fails, gives the window for that reading alone and counts a miss; the third miss for one model and window
// keeps the window as the point and asks no more.
async function compactPointOf($: EngineInterface, window: number): Promise<number> {
  const key = `${(await readSession($)).model ?? ''}:${window}`
  const known = (await readHandoff($)).compactPoint
  if (handoffMemory.pointKey === key && known !== null) return known
  if (handoffMemory.pointMiss.key !== key) handoffMemory.pointMiss = { key, count: 0 }
  const breakdown = await readBreakdown($)
  if (breakdown === null) {
    const count = ++handoffMemory.pointMiss.count
    const point = count >= 3 ? window : null
    if (point !== null) handoffMemory.pointKey = key
    await updateHandoff($, current => (current.compactPoint === point ? current : { ...current, compactPoint: point }))
    return window
  }
  const point = breakdown.isAutoCompactEnabled && breakdown.autoCompactThreshold !== undefined ? breakdown.autoCompactThreshold : window
  handoffMemory.pointKey = key
  await updateHandoff($, current => (current.compactPoint === point ? current : { ...current, compactPoint: point }))
  return point
}

// A save runs from a 0 ms timer, so no hook waits on git; a request while one runs joins it
function startSave($: EngineInterface, by: SaveTrigger): Promise<SaveResult> {
  if (handoffMemory.saving !== null) return handoffMemory.saving
  const saving = new Promise<SaveResult>(resolve => {
    $.clock.after(0, () => {
      writeHandoffFile($, by).then(resolve, () => resolve({ at: 0, isOk: false, reason: 'unknown' })).finally(() => {
        handoffMemory.saving = null
      })
    })
  })
  handoffMemory.saving = saving
  return saving
}

// What a save writes (spec 'What a save writes'): never over a file without the marker; the one git call; the text
// masked for keys, emails and phones whatever REC's level. A save arms the resume prompt unless the stack stood F8 down.
async function writeHandoffFile($: EngineInterface, by: SaveTrigger): Promise<SaveResult> {
  const at = await $.clock.now()
  const before = await readHandoff($)
  let result: SaveResult
  let percent: number | null = null
  try {
    if (await isForeignFile($)) result = { at, isOk: false, reason: FOREIGN }
    else {
      const git = await $.process.run(['git', '--no-optional-locks', 'status', '--porcelain=v1', '--branch'], { timeoutMs: 2000 })
        .then(gitPart, (err: unknown) => gitPart(err instanceof Error ? err : new Error(String(err))))
      const input = await readSaveInput($, at, git)
      percent = input.percent
      await $.fs.write(HANDOFF_PATH, maskForFile(handoffText(input)))
      result = { at, isOk: true, reason: null }
    }
  } catch (err) {
    result = { at, isOk: false, reason: (err instanceof Error ? err.message : String(err)).split('\n')[0] || 'unknown' }
  }
  await updateHandoff($, current => ({ ...current, lastSave: result }))
  if (!result.isOk) {
    toast($, TOASTS.failed(result.reason ?? 'unknown'))
    return result
  }
  handoffMemory.savedStep = (await readHandoff($)).handledStep
  if (!handoffMemory.stoodDown) handoffMemory.armedAt = at
  if (by === 'compact') toast($, TOASTS.compacting())
  else if (by === 'press') toast($, handoffMemory.stoodDown ? TOASTS.savedOnly() : TOASTS.saved())
  else if (before.lastSave?.isOk !== true && percent !== null) toast($, TOASTS.autoFirst(percent))
  return result
}

// A file at the path whose first line is not the marker is the person's own; no file is none
// A file there that the mod cannot read (over 4 MiB, locked, no access) is foreign too: only a missing file is none
async function isForeignFile($: EngineInterface): Promise<boolean> {
  if (!(await $.fs.exists(HANDOFF_PATH))) return false
  let text: string
  try {
    text = await $.fs.read(HANDOFF_PATH)
  } catch {
    return true
  }
  return text.split('\n')[0]?.trimEnd() !== MARKER
}

// What a save copies: the plan this session works on, its scores, git and the mod's counts. A plan file written
// before this session began is none of this session's.
async function readSaveInput($: EngineInterface, at: number, git: string[]): Promise<SaveInput> {
  const stored = await readHandoff($)
  const usage = await readUsage($)
  const session = await readSession($)
  const plans = await readPlans($)
  const items = await readTasks($)
  const credited = creditedPlan(plans, (await readView($)).pinnedPlan, items.length > 0)
  let plan: SaveInput['plan'] = credited === 'tasks' ? 'tasks' : null
  let scores: ScoresPart | null = null
  if (credited !== null && credited !== 'tasks' && credited.value !== null && plans.watchedSince !== null && credited.mtimeMs >= plans.watchedSince) {
    const view = (await planViewOf($, plans, items, credited, at)).view
    if (view !== null) {
      const steps: PlanPart['steps'] = view.rows.map(row => ({
        id: row.step.id, title: row.step.title, status: row.step.status, actualMs: row.actualMs, forecastMs: row.forecastMs, notes: row.notes.length,
      }))
      plan = { file: credited.path ?? `${chosenPlansDir(FILE_PLANS_FOLDER)}/${credited.name}.json`, title: view.title, finished: view.finished, total: view.total, steps }
      const own = plans.scoreFiles.find(scoreFile =>
        scoreFile.value !== null && scoreFile.value.subject.kind === 'plan' && scoreFile.value.subject.ref === credited.name)
      const ownScores = own === undefined || own.value === null ? null : scoresView(own.value)
      if (own !== undefined && ownScores !== null) {
        scores = { name: own.name, totals: ownScores.totals, open: ownScores.open.map(finding => ({ id: finding.id, text: finding.text, severity: finding.severity })) }
      }
    }
  }
  const counted = Object.values(await readStats($))
  const isWorking = (await readLive($)).turnId !== null
  return {
    at, percent: handoffPercent(stored, usage), threshold: stored.threshold,
    session: await $.session.id(), model: session.model, git, plan, scores,
    counts: {
      turn: session.turnCount + (isWorking ? 1 : 0), durationMs: usage.startedAt === null ? null : at - usage.startedAt,
      calls: counted.reduce((sum, stat) => sum + stat.calls, 0), failed: counted.reduce((sum, stat) => sum + stat.failed, 0),
      agents: (await readAgents($)).length, costUsd: usage.costUsd, isEstimate: usage.rateWindows.length > 0,
    },
  }
}

// h, 4 and `/auto-handoff now`: the ask comes down and a save starts
export async function saveNow($: EngineInterface): Promise<void> {
  await updateHandoff($, current => (current.isAskUp ? { ...current, isAskUp: false } : current))
  void startSave($, 'press')
}

// r: the ask comes down until the next step
export async function dismissAsk($: EngineInterface): Promise<void> {
  await updateHandoff($, current => (current.isAskUp ? { ...current, isAskUp: false } : current))
}

// c: a save first, unless one was made at this step, then Phase 2's compaction; a failed save compacts nothing, so
// the context is never lost without its handoff
export async function saveThenCompact($: EngineInterface, pending: Pending): Promise<void> {
  const stored = await readHandoff($)
  await dismissAsk($)
  if (!(stored.lastSave?.isOk === true && handoffMemory.savedStep === stored.handledStep)) {
    if (!(await startSave($, 'compact')).isOk) return
  }
  await compactNow($, pending)
}

// A /clear within 2 hours of the last save fills the resume prompt into an empty draft, once; a draft that is not
// empty, or a fill a dialog refuses, gets the toast that names the file. A stood-down session fills nothing.
export async function fillResumePrompt($: EngineInterface): Promise<void> {
  const at = handoffMemory.armedAt
  handoffMemory.armedAt = null
  if (at === null || handoffMemory.stoodDown || (await $.clock.now()) - at > RESUME_WINDOW_MS) return
  const draft = await $.prompt.read()
  if (draft.text.trim() === '' && (await $.prompt.fill({ text: RESUME_PROMPT })).isFilled) toast($, TOASTS.filled(at))
  else toast($, TOASTS.fallback(at))
}

// A main-loop reading against F8's steps: ask mode puts up the ask, auto mode saves, once per step
export async function stepHandoff($: EngineInterface, tokens: number | undefined, window: number): Promise<void> {
  if (tokens === undefined) return
  const percent = percentOf(tokens, await compactPointOf($, window))
  const stored = await readHandoff($)
  const steps = stepsOf(stored.threshold)
  if (handoffMemory.rearm) {
    handoffMemory.rearm = false
    await updateHandoff($, current => ({ ...current, handledStep: stepUnder(percent, steps) }))
    return
  }
  if (stored.mode === 'off' || stored.stackStatus.state === 'stood-down') return
  const step = nextStep(stored.handledStep, percent, steps)
  if (step === null) return
  await updateHandoff($, handoff => ({ ...handoff, handledStep: step, isAskUp: handoff.mode === 'ask' }))
  if (stored.mode === 'ask') toast($, TOASTS.ask(step))
  else void startSave($, 'auto')
}

// The state line a bare /auto-handoff prints: the mode, the threshold, F8's context percent and the last save; stood
// down, the runway while it applies, as the HANDOFF row
async function handoffStateLine($: EngineInterface): Promise<string> {
  const stored = await readHandoff($)
  const usage = await readUsage($)
  const percent = handoffPercent(stored, usage)
  const ctx = percent === null ? 'ctx –' : `ctx ${percent}%`
  if (stored.stackStatus.state === 'stood-down') {
    const runway = runwayOf(await readStack($), usage, (await readSession($)).model)
    return `${runway === null ? ctx : `ctx ${runway.percent}% of ${tokensText(runway.resumeAt)}`} · handoff by Alfred Code`
  }
  if (stored.mode === 'off') return `Handoff: off · ${ctx}`
  const saved = stored.lastSave?.isOk === true ? ` · last save ${clockText(stored.lastSave.at)} (${HANDOFF_PATH})` : ''
  return `Handoff: ${stored.mode} at ${stored.threshold}% · ${ctx}${saved}`
}

// The handoff's side of a status file read (F8's stand-down, Decision 13): Alfred Code's state, and a stand-down lifted
// steps at the last reading
export async function followStatusFile($: EngineInterface, text: string | null, id: string, inWindow: boolean): Promise<void> {
  let found: ReturnType<typeof parseStatus> | null = text === null ? null : parseStatus(text, id)
  if (found === null && inWindow && handoffMemory.stoodDown) found = { state: 'stood-down', reason: null }
  const wasStoodDown = handoffMemory.stoodDown
  handoffMemory.stoodDown = found?.state === 'stood-down'
  const alfred: Handoff['stackStatus'] = found === null || found.state === 'runs' ? { state: 'none', reason: null } : { state: found.state, reason: found.reason }
  await updateHandoff($, current => {
    if (current.stackStatus.state === alfred.state && current.stackStatus.reason === alfred.reason) return current
    return { ...current, stackStatus: alfred, isAskUp: alfred.state === 'stood-down' ? false : current.isAskUp }
  })
  // A stand-down lifted by this read steps at the last reading, so the ask returns without waiting for a turn; a
  // compaction's re-arm waits for a fresh reading instead
  if (!wasStoodDown || handoffMemory.stoodDown || handoffMemory.rearm) return
  const usage = await readUsage($)
  if (usage.contextTokens !== null && usage.contextWindow !== null) await stepHandoff($, usage.contextTokens, usage.contextWindow)
}

export async function runHandoffCommand($: EngineInterface, e: MatchedInput<'command.run', { command: 'auto-handoff' }>, pending: Pending) {
  const args = e.args.trim().toLowerCase()
  if (args === 'now') {
    await saveNow($)
    return { text: `Saving a handoff to ${HANDOFF_PATH}.` }
  }
  // The ask's c and r, for a screen where its keys and clicks do not reach the mod (the user, 2026-11-12)
  if (args === 'compact') {
    void saveThenCompact($, pending)
    return { text: `Saving a handoff to ${HANDOFF_PATH}, then compacting.` }
  }
  if (args === 'later') {
    if (!(await readHandoff($)).isAskUp) return { text: 'No handoff ask is up.' }
    await dismissAsk($)
    return { text: 'The handoff ask is down until the next step.' }
  }
  const mode = MODES.find(mode => mode === args)
  if (mode !== undefined) return { text: mask(await writeUserField($, 'handoff', mode)) }
  // 'at 70', as 0.7 took it, or a bare '70'
  const at = /^(?:at(?:\s+(.*))?|(\d.*))$/.exec(args)
  if (at !== null) {
    const word = at[1] ?? at[2] ?? ''
    const percent = /^\d+$/.test(word) ? Number(word) : NaN
    if (!isThreshold(percent)) return { text: `The first ask takes a whole number from 10 to 95.\n${handoffUsage(sourceFileName('user', isConfigDirSet()))}` }
    return { text: mask(await writeUserField($, 'handoffAt', percent)) }
  }
  await loadSettings($)
  await applyHandoffSetting($)
  const state = await handoffStateLine($)
  const from = resolvedSettings()?.from
  const sources = (await readHandoff($)).stackStatus.state === 'stood-down' || from === undefined
    ? ''
    : ` · mode from ${sourceLabel(from.handoff, '/auto-handoff', isConfigDirSet())} · first ask from ${sourceLabel(from.handoffAt, '/auto-handoff', isConfigDirSet())}`
  return { text: mask(`${state}${sources}\n${handoffUsage(sourceFileName('user', isConfigDirSet()))}`) }
}

// A compaction's pending re-arm and the step saved at belong to the conversation before
export function forgetHandoffSteps(): void {
  handoffMemory.rearm = false
  handoffMemory.savedStep = null
}
