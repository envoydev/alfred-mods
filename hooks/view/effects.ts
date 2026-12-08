// The inspect pane's view atom, made, read and updated here alone: `claude plugin validate` refuses an atom or a ref
// handed to another module. Change the shape tag when the view's fields change: it declines what an earlier version
// stored, which outlives a reload.
import { atom, read, update } from 'claude-code'
import type { EngineInterface } from 'claude-code'
import type { View } from './types'

const INITIAL_VIEW: View = { tab: 'now', expandedIds: [], pinnedPlan: null }
const viewAtom = atom({ plugin: 'alfred-mods', key: 'view' } as const, INITIAL_VIEW, { shape: 'view-4' })
export function readView($: EngineInterface) {
  return read($, viewAtom)
}
export function updateView($: EngineInterface, change: (value: View) => View) {
  return update($, viewAtom, change)
}
export function resetView($: EngineInterface) {
  return update($, viewAtom, () => INITIAL_VIEW)
}

// Whether the person sees the pane now, from the engine's record: it outlives a /clear and a reload, and knows a
// pane placed after it waited undrawn
export async function isInspectDrawn($: EngineInterface): Promise<boolean> {
  return (await $.ui.panes()).some(pane => pane.id === 'inspect' && pane.isShown && pane.isPlaced)
}
