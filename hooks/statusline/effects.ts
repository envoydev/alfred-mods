// The status line's sync and its memory, made and changed here alone. It sits before the band, which sets the shown flag
// through `setBandShown` and reads the pin through `isStatusLinePinned`.
import type { EngineInterface } from 'claude-code'
import { readSession, readUsage } from '../session/effects'
import { readStack } from '../stack/effects'
import { statusText } from '../band/band'
import { mask } from '../rec/mask'
import { readRec } from '../rec/effects'
import { readFailures } from '../tools/effects'
import { runwayOf } from '../stack/stack'

// The status line under the prompt, which Claude Code draws while the band is collapsed (spec D2): set only when its
// text changes, cleared once nothing needs the person. The context's percent is the band's, against the runway while
// it applies. `last` is null until the module's first call, which is always sent: a line an earlier copy of the mod
// pinned before a reload is cleared or replaced at once. `isBandShown` is the band's last render (spec 2026-11-11, D6),
// set by the band.
const statusLineMemory = { last: null as string | undefined | null, isBandShown: false }

export function setBandShown(isShown: boolean): void {
  statusLineMemory.isBandShown = isShown
}

export function isStatusLinePinned(): boolean {
  const last = statusLineMemory.last
  return typeof last === 'string' && last !== ''
}

export async function syncStatusLine($: EngineInterface): Promise<void> {
  const usage = await readUsage($)
  const runway = runwayOf(await readStack($), usage, (await readSession($)).model)
  const raw = statusText({
    percent: runway?.percent ?? usage.contextPercent, newFailures: (await readFailures($)).filter(failure => failure.isNew).length,
    recLevel: (await readRec($)).level, isBandShown: statusLineMemory.isBandShown,
  })
  const text = raw === null ? undefined : mask(raw)
  if (text === statusLineMemory.last) return
  statusLineMemory.last = text
  $.ui.status(text)
}
