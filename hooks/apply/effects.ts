// The settings apply flow: what the read of the settings brings into the mod's state, run inside the read's queue
import type { EngineInterface } from 'claude-code'
import type { HookInput, HookNext } from '../core/types'
import { toast } from '../core/effects'
import { loadSettings, recInForce } from '../settings/effects'
import { recStatus } from '../rec/rec'
import { applyRec, noteRecLevel, recWordCount } from '../rec/effects'
import { applyQuiet } from '../tools/effects'
import { applyBandSetting } from '../band/effects'
import { applyHandoffSetting } from '../handoff/effects'
import { guessEffort } from '../effort/effects'
import { syncStatusLine } from '../statusline/effects'

// The values just read into REC, the quiet rows, the band, the handoff, the effort guess and the status line; a REC
// level that changed is told once, here
export async function applySettings($: EngineInterface, isStart = false): Promise<void> {
  await applyRec($)
  const level = recInForce()?.level ?? 'off'
  if (noteRecLevel(level, isStart)) toast($, recStatus(level, recWordCount()))
  await applyQuiet($)
  await applyBandSetting($)
  await applyHandoffSetting($)
  // A /effort or /model that saved a level before the first request moves the guess
  await guessEffort($)
  await syncStatusLine($)
}

// The read and the apply in one queue slot, so two never interleave
export function loadAndApply($: EngineInterface, isStart = false): Promise<void> {
  return loadSettings($, isStart, () => applySettings($, isStart))
}

export function reloadSettingsSoon($: EngineInterface, e: HookInput<'classic.ConfigChange'>, next: HookNext<'classic.ConfigChange'>) {
  $.clock.after(0, () => {
    loadAndApply($).catch(() => undefined)
  })
  return next(e)
}
