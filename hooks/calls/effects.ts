// The tool calls' flow: the tools folder's two handlers that settle a call, each followed by the status line's sync, as
// the line reads what a settled call changed. It owns no atom and no module memory: tools keeps the calls' state. A
// handler that throws is not synced: the lifecycle tick does it within a second.
import type { EngineInterface } from 'claude-code'
import type { Pending, HookInput, HookNext } from '../core/types'
import type { ToolCall } from '../tools/types'
import { notePermissionDenied as noteDenied, trackToolCall as trackCall } from '../tools/effects'
import { syncStatusLine } from '../statusline/effects'

export async function trackToolCall($: EngineInterface, e: HookInput<'tool.call'>, next: HookNext<'tool.call'>, calls: Map<string, ToolCall>, pending: Pending) {
  const ran = await trackCall($, e, next, calls, pending)
  await syncStatusLine($)
  return ran
}

export async function notePermissionDenied($: EngineInterface, e: HookInput<'classic.PermissionDenied'>, next: HookNext<'classic.PermissionDenied'>, calls: Map<string, ToolCall>) {
  const answered = await noteDenied($, e, next, calls)
  await syncStatusLine($)
  return answered
}
