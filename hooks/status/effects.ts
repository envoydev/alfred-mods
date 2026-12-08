// The status file's follow-up: stack's reads run it inside their queue, so two reads never interleave. It owns no atom
// and no module memory: stack keeps the read, handoff the stand-down.
import type { EngineInterface } from 'claude-code'
import { followStatusFile } from '../handoff/effects'
import { readStatusAfterPrompt as readStackAfterPrompt, readStatusAfterStartOver as readStackAfterStartOver, readStatusFile as readStackFile } from '../stack/effects'

export function readStatusFile($: EngineInterface, keep = false): Promise<boolean> {
  return readStackFile($, keep, read => followStatusFile($, read.text, read.id, read.inWindow))
}

export function readStatusAfterStartOver($: EngineInterface): Promise<void> {
  return readStackAfterStartOver($, read => followStatusFile($, read.text, read.id, read.inWindow))
}

export function readStatusAfterPrompt<Result>($: EngineInterface, running: Promise<Result>): Promise<Result> {
  return readStackAfterPrompt($, running, read => followStatusFile($, read.text, read.id, read.inWindow))
}
