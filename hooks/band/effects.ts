// The band folder's $.state atoms, made, read and updated here alone: `claude plugin validate` refuses an atom or a
// ref handed to another module. Change a shape tag when that value's fields change: it declines what an earlier version
// stored, which outlives a reload.
import { atom, read, update } from 'claude-code'
import type { Caught, EngineInterface } from 'claude-code'
import type { BandInput, BandMode, BandSetting } from './types'
import { readLive, readSession, readPace, readTick, readTotals, readTurns, readUsage } from '../session/effects'
import { readAccount } from '../account/effects'
import { readStack, readScoreLevel } from '../stack/effects'
import { bandLines, statusText, underRows } from './band'
import { mask } from '../rec/mask'
import { settingsInForce } from '../settings/effects'
import { readRec } from '../rec/effects'
import { readFailures, readStats } from '../tools/effects'
import { runwayOf } from '../stack/stack'
import { readKit, readKitScoreLevel } from '../kit/effects'
import { alfredModesLine, kitModesLine, modelsLine } from './modes'
import { SOURCE_LABEL_CELLS } from './constants'
import { readHandoff, saveNow } from '../handoff/effects'
import { recSummary } from '../rec/rec'
import { openInspectFromBand } from '../inspect/effects'
import { readParts } from '../context/effects'
import { compactNow, readCache } from '../cache/effects'
import { readAgents } from '../agents/effects'
import { readPlanDrawing } from '../plan/effects'
import { forecastTargetOf } from '../handoff/handoff'
import type { Pending, MatchedInput, MatchedNext } from '../core/types'
import { drawLines, drawNote, drawUnder, drawUnderNote } from '../core/draw'
import { bandFailed } from '../core/failsafe'
import { isNoColor, settlePresses } from '../core/effects'
import { spinnerSuffix } from './working'
import { printable } from '../core/format'
import { mcpItem } from '../mcp/mcp'
import { readMcp } from '../mcp/effects'
import { transcriptState } from '../transcript/effects'
import { leaveOutSkipped, neverAskSkip, readSkipAsk } from '../skip/effects'
import { ASK_BUTTONS } from '../skip/constants'

// Calm until session start reads the setting, which turns it full when nothing is stored: a test that never starts
// a session draws the band it was written for
const INITIAL_BAND_SETTING: BandSetting = { mode: 'calm' }
const bandSettingAtom = atom({ plugin: 'alfred-mods', key: 'band' } as const, INITIAL_BAND_SETTING, { shape: 'band-1' })
export function readBandSetting($: EngineInterface) {
  return read($, bandSettingAtom)
}
function updateBandSetting($: EngineInterface, change: (value: BandSetting) => BandSetting) {
  return update($, bandSettingAtom, change)
}

// The status line under the prompt, which Claude Code draws while the band is collapsed (spec D2): set only when its
// text changes, cleared once nothing needs the person. The context's percent is the band's, against the runway while
// it applies. `last` is null until the module's first call, which is always sent: a line an earlier copy of the mod
// pinned before a reload is cleared or replaced at once.
const statusLineMemory = { last: null as string | undefined | null }

// Whether the band is in view, as its last render found it (spec 2026-11-11, D6): it drew lines, `isCollapsed` is
// exactly false (a build before 2.1.321 hands none) and no survey covers it. One flag for the session, the last render
// deciding; the one-second tick carries a change to the pinned line.
// `isUnder` mirrors the setting for the hooks' `.catch`, which cannot read state (spec 2026-11-11 band-under U1).
// Under (U2): `columns`, the terminal site above's last `bodyColumns`; `hasFooter`, the terminal's footer hook has run
// this session, so the site above may pass; `hasStatusLine`, a `statusLine` is set, which the fullscreen budget leaves
// room for.
const bandMemory = { isShown: false, isUnder: false, columns: null as number | null, hasFooter: false, hasStatusLine: false }

export async function syncStatusLine($: EngineInterface): Promise<void> {
  const usage = await readUsage($)
  const runway = runwayOf(await readStack($), usage, (await readSession($)).model)
  const raw = statusText({
    percent: runway?.percent ?? usage.contextPercent, newFailures: (await readFailures($)).filter(failure => failure.isNew).length,
    recLevel: (await readRec($)).level, isBandShown: bandMemory.isShown,
  })
  const text = raw === null ? undefined : mask(raw)
  if (text === statusLineMemory.last) return
  statusLineMemory.last = text
  $.ui.status(text)
}

// "band", "bandRows" and "bandPlace" into the band's setting
export async function applyBandSetting($: EngineInterface): Promise<BandMode> {
  const values = settingsInForce()
  const mode: BandMode = values.band
  const isOpen = values.bandRows
  const isUnder = values.bandPlace === 'under'
  bandMemory.isUnder = isUnder
  const next: BandSetting = { mode, ...(isOpen ? { isToolsOpen: true } : {}), ...(isUnder ? { isUnder: true } : {}) }
  await updateBandSetting($, setting =>
    (setting.mode === mode && (setting.isToolsOpen === true) === isOpen && (setting.isUnder === true) === isUnder ? setting : next))
  return mode
}

// Under the input on the terminal, once its footer has drawn, the site above is Claude Code's (spec band-under U2)
const isPassingAbove = (surface: string): boolean => bandMemory.isUnder && surface === 'terminal' && bandMemory.hasFooter

// The band's lines from the session's state, for the site above or the footer (spec band-under U2): the same reads, the
// place's own width, rows and turn
async function readBandInput(
  $: EngineInterface, at: { columns: number; maxRows: number | undefined; isWorking: boolean; under?: BandInput['under']; isLeftOut: boolean },
): Promise<BandInput> {
  // Read so the running times redraw each second while a turn runs
  await readTick($)
  const now = await $.clock.now()
  const drawing = await readPlanDrawing($, now)
  const usage = await readUsage($)
  const handoff = await readHandoff($)
  const st = await readStack($)
  const session = await readSession($)
  const runway = runwayOf(st, usage, session.model)
  const setting = await readBandSetting($)
  const parts = await readParts($)
  const account = await readAccount($)
  const kit = await readKit($)
  const transcript = transcriptState()
  return {
    now, columns: at.columns, ...(at.maxRows === undefined ? {} : { maxRows: at.maxRows }), isWorking: at.isWorking,
    live: await readLive($), usage, session, turns: await readTurns($),
    newFailures: (await readFailures($)).filter(failure => failure.isNew).length, pace: await readPace($), agents: await readAgents($),
    cache: await readCache($), plan: drawing.band, isPlanInvalid: drawing.invalid, score: drawing.score, isPlanScore: drawing.isPlanScore, scoreLevel: (await readScoreLevel($)) ?? (await readKitScoreLevel($)), rec: recSummary(await readRec($)),
    forecast: forecastTargetOf(handoff, usage, runway), handoffAskStep: handoff.isAskUp ? handoff.handledStep : null, isSkipAskUp: (await readSkipAsk($)).isAskUp, runway,
    account: { org: account.org, kind: account.kind }, mcp: mcpItem(await readMcp($)), alfredModes: alfredModesLine(st, at.columns - SOURCE_LABEL_CELLS), kitModes: kitModesLine(kit, at.columns - SOURCE_LABEL_CELLS), models: modelsLine(kit, at.columns - SOURCE_LABEL_CELLS),
    mode: setting.mode, totals: await readTotals($), stats: await readStats($),
    isToolsOpen: setting.isToolsOpen === true, skillListing: parts.skills ?? null,
    rules: {
      always: parts.rules ?? [], byPath: session.pathRuleKeys ?? [], isTracked: transcript.isKnown || !at.isLeftOut,
      isSinceResume: !transcript.isCountedInFull,
      ...(transcript.note === null ? {} : { note: transcript.note }),
    },
    ...(at.under === undefined ? {} : { under: at.under }),
  }
}

// What the band's buttons do, above or under
function bandButtons($: EngineInterface, pending: Pending): Record<string, () => Promise<void>> {
  return settlePresses($, {
    inspect: () => openInspectFromBand($), compact: () => compactNow($, pending), handoff: () => saveNow($),
    [ASK_BUTTONS.leave.key]: () => leaveOutSkipped($), [ASK_BUTTONS.never.key]: () => neverAskSkip($),
  })
}

export async function drawBandAbove($: EngineInterface, e: MatchedInput<'ui.render', { component: 'AbovePrompt' }>, next: MatchedNext<'ui.render', { component: 'AbovePrompt' }>, pending: Pending, isLeftOut: boolean) {
  // Decided on module memory, so a person above meets no new read before the survey's check; the read keeps this
  // hook drawn again on a later "bandPlace": "above". The width it lends the footer redraws it only on a change.
  if (isPassingAbove(e.surface)) {
    await readBandSetting($)
    if (bandMemory.columns !== e.props.bodyColumns) {
      bandMemory.columns = e.props.bodyColumns
      $.ui.invalidate('ui.render')
    }
    return next(e)
  }
  if (e.props.hasSurvey) {
    bandMemory.isShown = false
    return next(e)
  }
  const lines = bandLines(await readBandInput($, { columns: e.props.bodyColumns, maxRows: e.props.maxRows, isWorking: e.props.isWorking, isLeftOut }))
  bandMemory.isShown = lines.length > 0 && e.props.isCollapsed === false
  if (lines.length === 0) return next(e)
  return drawLines($.ui.resolve(e), e, lines, { noColor: await isNoColor($), press: bandButtons($, pending), columns: e.props.bodyColumns })
}

export async function drawBandUnder($: EngineInterface, e: MatchedInput<'ui.render', { component: 'PromptHint' }>, next: MatchedNext<'ui.render', { component: 'PromptHint' }>, pending: Pending, isLeftOut: boolean) {
  const setting = await readBandSetting($)
  const viewport = e.viewport
  if (setting.isUnder !== true || e.surface !== 'terminal' || viewport === undefined) return next(e)
  if (!bandMemory.hasFooter) {
    bandMemory.hasFooter = true
    $.ui.invalidate('ui.render')
  }
  const columns = Math.min(viewport.columns - 5, bandMemory.columns ?? Infinity)
  const isPinned = typeof statusLineMemory.last === 'string' && statusLineMemory.last !== ''
  const maxRows = underRows(viewport, { hasStatusLine: bandMemory.hasStatusLine, isPinned })
  const under = { buttons: viewport.isFullscreen === true ? 'click' as const : 'text' as const }
  const lines = bandLines(await readBandInput($, { columns, maxRows, isWorking: e.props.isWorking, under, isLeftOut }))
  bandMemory.isShown = lines.length > 0
  const beneath = await next(e)
  if (lines.length === 0) return beneath
  return drawUnder($.ui.resolve(e), e, beneath, lines, { noColor: await isNoColor($), press: bandButtons($, pending), columns })
}

export async function drawSpinner($: EngineInterface, e: MatchedInput<'ui.render', { component: 'Spinner' }>, next: MatchedNext<'ui.render', { component: 'Spinner' }>) {
  const text = spinnerSuffix({
    requestId: e.requestId ?? '', live: await readLive($), percent: (await readUsage($)).contextPercent, agents: await readAgents($),
  })
  // REC masks the engine's word and message as well as the mod's own suffix
  const word = mask(e.props.word)
  const message = e.props.message === null ? null : mask(e.props.message)
  const props = word === e.props.word && message === e.props.message ? e.props : { ...e.props, word, message }
  if (text === null) return props === e.props ? next(e) : next({ ...e, props })
  return next({ ...e, props: { ...props, suffix: `${e.props.suffix} ${mask(printable(text))}` } })
}

// The band above's .catch: what draws when its hook failed
export function drawBandAboveFailed($: EngineInterface, e: MatchedInput<'ui.render', { component: 'AbovePrompt' }>, next: MatchedNext<'ui.render', { component: 'AbovePrompt' }> & Caught) {
  if (isPassingAbove(e.surface)) return next(e)
  bandMemory.isShown = false
  return drawNote($.ui.resolve(e), bandFailed(next.error.kind))
}

// The band under's .catch: what draws when its hook failed
export async function drawBandUnderFailed($: EngineInterface, e: MatchedInput<'ui.render', { component: 'PromptHint' }>, next: MatchedNext<'ui.render', { component: 'PromptHint' }> & Caught) {
  if (!bandMemory.isUnder || e.surface !== 'terminal') return next(e)
  bandMemory.isShown = false
  return drawUnderNote($.ui.resolve(e), await next(e), bandFailed(next.error.kind))
}

// Each session, and each start-over, proves its footer again before the site above passes (spec band-under U2)
export async function resetBandFooter($: EngineInterface): Promise<void> {
  bandMemory.hasFooter = false
  bandMemory.columns = null
  const statusLine = await $.settings.read({ key: 'statusLine' }).catch(() => null)
  bandMemory.hasStatusLine = statusLine !== null && statusLine !== undefined
}
