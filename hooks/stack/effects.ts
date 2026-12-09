// The stack folder's $.state atoms, made, read and updated here alone: `claude plugin validate` refuses an atom or a
// ref handed to another module. Change a shape tag when that value's fields change: it declines what an earlier version
// stored, which outlives a reload.
import { atom, read, update } from 'claude-code'
import type { EngineInterface, Timer } from 'claude-code'
import type { Stack, StatusRead } from './types'
import { statusPaths } from '../handoff/handoff'
import { REREAD_AFTER_START_OVER_MS, STACK_TOASTS } from './constants'
import { NO_FILE, UNREADABLE, fillReady, fillToast, parseStack } from './stack'

const INITIAL_STACK: Stack = {
  state: 'none', reason: null, fullContext: null, model: null, window: null, resumeAt: null, hasNoOffer: false, autoRun: null, scorer: null, autoCompact: null, plan: null,
  hasPrompt: false, updatedAt: null, readAt: null, ignoredFields: [],
}
const stackAtom = atom({ plugin: 'alfred-mods', key: 'stack' } as const, INITIAL_STACK, { shape: 'stack-3' })
export function readStack($: EngineInterface) {
  return read($, stackAtom)
}
function updateStack($: EngineInterface, change: (value: Stack) => Stack) {
  return update($, stackAtom, change)
}
export function resetStack($: EngineInterface) {
  return update($, stackAtom, () => INITIAL_STACK)
}

// The stack's resume prompt, in module memory only (Phase 5 spec 'Where values live'); `last`, the `stack` value the
// last read wrote, which a read inside `keepUntil` (10 s after a /clear, a resume or a fork) writes back when the new
// id has no file yet; `reading`, the read running, so reads never interleave; `reread`, the handler's one reread
const stackMemory = {
  prompt: null as string | null, last: null as Stack | null, keepUntil: 0, reading: Promise.resolve(false) as Promise<boolean>,
  reread: null as Timer | null,
  // The project root `$.session.root()` gave at session.start, which a root that moves mid-session leaves behind
  startRoot: null as string | null,
}

// Alfred Code's scoring level while its status file is in use and scoring is on, which colours the band's score
export async function readScoreLevel($: EngineInterface): Promise<number | null> {
  const stack = await readStack($)
  return stack.state === 'used' && stack.scorer !== null && stack.scorer.on ? stack.scorer.level : null
}

// The root at session start, kept for the session so a status file under it is still found after the root moves
export async function rememberStartRoot($: EngineInterface): Promise<void> {
  stackMemory.startRoot = await $.session.root().catch(() => null)
}

// Reads run one at a time; each resolves to whether the session's status file exists. `after` runs inside the read's
// place in the queue, once the stack is written, with what the read found
export function readStatusFile($: EngineInterface, keep: boolean, after: (read: StatusRead) => Promise<void>): Promise<boolean> {
  const next = stackMemory.reading.then(() => readStatusFileNow($, keep, after))
  stackMemory.reading = next.catch(() => false)
  return next
}

// The stack's status file for this session, one read for both atoms. F8's stand-down (Decision 13): a missing or
// unreadable file is no file, unless `keep` or the window holds a stand-down across a /clear until a later read. The
// `stack` atom (Phase 5): no file, unreadable, ignored with Phase 4's reason, or used field by field.
async function readStatusFileNow($: EngineInterface, keep: boolean, after: (read: StatusRead) => Promise<void>): Promise<boolean> {
  const id = await $.session.id()
  const root = await $.session.root().catch(() => null)
  const now = await $.clock.now()
  const inWindow = keep || now < stackMemory.keepUntil
  let exists = false
  let text: string | null = null
  // The first candidate that exists wins; one that cannot be checked is skipped, one that exists and cannot be read
  // stands as an unreadable file
  for (const path of statusPaths(id, { root, startRoot: stackMemory.startRoot })) {
    try {
      if (!(await $.fs.exists(path))) continue
    } catch {
      continue
    }
    exists = true
    text = await $.fs.read(path).catch(() => null)
    break
  }
  await writeStackFrom($, { exists, text, id, now, inWindow })
  await after({ exists, text, id, inWindow })
  return exists
}

// The `stack` atom from one read: inside the window a missing file writes back the last value and keeps the prompt;
// every other read writes its own value, and `last` with it
async function writeStackFrom(
  $: EngineInterface, reading: { exists: boolean; text: string | null; id: string; now: number; inWindow: boolean },
): Promise<void> {
  if (!reading.exists && reading.inWindow) {
    const last = stackMemory.last
    if (last !== null) await updateStack($, stored => (JSON.stringify(stored) === JSON.stringify(last) ? stored : last))
    return
  }
  const parsed = reading.text === null ? null : parseStack(reading.text, reading.id)
  const base: Stack = { ...INITIAL_STACK, readAt: reading.now }
  const next: Stack = !reading.exists ? { ...base, reason: NO_FILE }
    : parsed === null ? { ...base, state: 'ignored', reason: UNREADABLE }
    : parsed.state === 'ignored' ? { ...base, state: 'ignored', reason: parsed.reason }
    : { ...base, ...parsed.fields, state: 'used', hasPrompt: parsed.prompt !== null }
  stackMemory.prompt = parsed?.state === 'used' ? parsed.prompt : null
  stackMemory.last = next
  await updateStack($, stack => (JSON.stringify(stack) === JSON.stringify(next) ? stack : next))
}

// `f` in the ALFRED CODE section: the stack's resume prompt into an empty draft, never sent. A press from a frame drawn
// before the prompt went away or the file stopped owning the full context fills nothing (Decision 7).
// f, or '/inspect fill': what it did, which the press toasts and the command answers
export async function fillStackPrompt($: EngineInterface): Promise<string> {
  const text = stackMemory.prompt
  if (!fillReady(await readStack($), text)) return STACK_TOASTS.gone
  if ((await $.prompt.read()).text.trim() !== '') return STACK_TOASTS.notEmpty
  return fillToast(await $.prompt.fill({ text }))
}

// The resume prompt the status file last gave, for the Stack tab
export function stackPrompt(): string | null {
  return stackMemory.prompt
}

// Until `until`, a read that finds no file keeps the last values; a re-read still pending is cancelled
export function openKeepWindow(until: number): void {
  stackMemory.keepUntil = until
  stackMemory.reread?.cancel()
  stackMemory.reread = null
}

// After a start-over: this read, finding no file, reads once more at 2 s, and `reread` follows that second read
export async function readStatusAfterStartOver(
  $: EngineInterface, after: (read: StatusRead) => Promise<void>, reread: (read: StatusRead) => Promise<void> = after,
): Promise<void> {
  if (!(await readStatusFile($, true, after))) {
    stackMemory.reread = $.clock.after(REREAD_AFTER_START_OVER_MS, () => {
      stackMemory.reread = null
      readStatusFile($, false, reread).catch(() => undefined)
    })
  }
}

// After a prompt: `next` runs the UserPromptSubmit settings hooks, where Alfred Code writes its modes, so the file is
// read once the hook that called `next` has its result; the read runs on, and the prompt is not held for it
export async function readStatusAfterPrompt<Result>(
  $: EngineInterface, running: Promise<Result>, after: (read: StatusRead) => Promise<void>,
): Promise<Result> {
  const result = await running
  readStatusFile($, false, after).catch(() => undefined)
  return result
}
