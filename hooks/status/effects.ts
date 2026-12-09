// The status file's follow-up: stack's reads run it inside their queue, so two reads never interleave. It owns no atom
// and no module memory: stack keeps the read, handoff the stand-down.
import type { EngineInterface } from 'claude-code'
import type { Pending } from '../core/types'
import type { StatusRead } from '../stack/types'
import { queuePlanReload } from '../plan/effects'
import { followStatusFile } from '../handoff/effects'
import { readStatusAfterPrompt as readStackAfterPrompt, readStatusAfterStartOver as readStackAfterStartOver, readStatusFile as readStackFile } from '../stack/effects'

export function readStatusFile($: EngineInterface, keep = false): Promise<boolean> {
  return readStackFile($, keep, read => followStatusFile($, read.text, read.id, read.inWindow))
}

// The 2-second re-read finds the file the start-over's own read missed: the plan it names is read on the spot
export function readStatusAfterStartOver($: EngineInterface, pending: Pending): Promise<void> {
  const follow = (read: StatusRead) => followStatusFile($, read.text, read.id, read.inWindow)
  return readStackAfterStartOver($, follow, async read => {
    await follow(read)
    if (read.exists) queuePlanReload($, pending)
  })
}

export function readStatusAfterPrompt<Result>($: EngineInterface, running: Promise<Result>): Promise<Result> {
  return readStackAfterPrompt($, running, read => followStatusFile($, read.text, read.id, read.inWindow))
}
