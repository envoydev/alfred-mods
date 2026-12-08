// The compaction flow: a compaction of the mod's own ([Compact], the handoff's c, /auto-handoff compact) or of Claude
// Code's, counted once, and what each one re-arms: REC's note, the handoff ask, the session's count, the cache's write
// and its toast. It owns no atom and no module memory: the folders it calls keep theirs.
import type { EngineInterface } from 'claude-code'
import type { Pending, HookInput, HookNext, MatchedInput } from '../core/types'
import { toast } from '../core/effects'
import { retellRecNote } from '../rec/effects'
import { noteCompaction } from '../session/effects'
import { armCacheToast, markCompacted } from '../cache/effects'
import { readBreakdownSoon } from '../context/effects'
import { dismissAsk, handoffStateLine, readHandoff, rearmAfterCompaction, saveNow, savedStep, startSave } from '../handoff/effects'
import { HANDOFF_PATH, MODES, handoffUsage, isThreshold } from '../handoff/handoff'
import { mask } from '../rec/mask'
import { isConfigDirSet, resolvedSettings, writeUserField } from '../settings/effects'
import { sourceFileName, sourceLabel } from '../settings/settings'

// A main-loop compaction that stands: counted, and the cache cold, as its cached prefix is gone; a compaction can drop
// REC's note from the history, so the next prompt carries it again
async function countCompaction($: EngineInterface, pending: Pending): Promise<void> {
  pending.compactionsCounted++
  retellRecNote()
  await rearmAfterCompaction($)
  const at = await $.clock.now()
  await noteCompaction($, at)
  await markCompacted($)
  await armCacheToast($, pending)
}

// [Compact]: the call comes first, so the press counts as the person's. The compaction is counted once: by the mod's
// own session.compact hook when the call passes through it, else here, as a host may skip the calling plugin whole.
// A skip or a failure is said, and a second press while one runs starts none.
export async function compactNow($: EngineInterface, pending: Pending): Promise<void> {
  if (pending.isCompacting) {
    toast($, 'Compact is already running.')
    return
  }
  pending.isCompacting = true
  const seen = pending.compactionsCounted
  try {
    const done = await $.session.compact()
    if (done.skip !== undefined) toast($, `Compact skipped: ${done.skip}`)
    else if (pending.compactionsCounted === seen) await countCompaction($, pending)
  } catch (err) {
    toast($, `Compact did not run: ${err instanceof Error ? err.message : String(err)}`)
  } finally {
    pending.isCompacting = false
  }
}

export async function trackCompaction($: EngineInterface, e: HookInput<'session.compact'>, next: HookNext<'session.compact'>, pending: Pending) {
  const compacted = await next(e)
  if (e.agentId === undefined && e.trigger !== 'precompute' && compacted.skip === undefined) {
    await countCompaction($, pending)
    readBreakdownSoon($)
  }
  return compacted
}

// c: a save first, unless one was made at this step, then Phase 2's compaction; a failed save compacts nothing, so
// the context is never lost without its handoff
export async function saveThenCompact($: EngineInterface, pending: Pending): Promise<void> {
  const stored = await readHandoff($)
  await dismissAsk($)
  if (!(stored.lastSave?.isOk === true && savedStep() === stored.handledStep)) {
    if (!(await startSave($, 'compact')).isOk) return
  }
  await compactNow($, pending)
}

// `refresh` reads the settings and applies them, so a change the bare command sees first is shown and told at once
export async function runHandoffCommand($: EngineInterface, e: MatchedInput<'command.run', { command: 'auto-handoff' }>, pending: Pending, refresh: () => Promise<void>) {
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
  await refresh()
  const state = await handoffStateLine($)
  const from = resolvedSettings()?.from
  const sources = (await readHandoff($)).stackStatus.state === 'stood-down' || from === undefined
    ? ''
    : ` · mode from ${sourceLabel(from.handoff, '/auto-handoff', isConfigDirSet())} · first ask from ${sourceLabel(from.handoffAt, '/auto-handoff', isConfigDirSet())}`
  return { text: mask(`${state}${sources}\n${handoffUsage(sourceFileName('user', isConfigDirSet()))}`) }
}
