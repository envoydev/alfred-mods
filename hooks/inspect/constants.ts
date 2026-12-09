// The /inspect command's named values: its help, the tab names, and the words for a copy that failed
import type { Tab } from './types'

// The commands for what a click or a key does in the pane (the user, 2026-11-12: in iTerm's main screen, with tabs,
// neither reaches the mod). Each answers with what it did, masked while REC is on.
export const inspectHelp = (userFile: string): string => 'Usage: /inspect [now|usage|agents|tools|cache|timeline|plan [name]|prompt] opens a tab, /inspect close closes the pane. ' +
  '/inspect show [n] and copy [n] act on tool failure n (1 the newest), report [n] on agent report n (1 the top), ' +
  `fill fills Alfred Code's resume prompt, skip leave|never answers the ask about hooks a managed plugin skips, band off|calm|full sets "band" in ${userFile}.`

export const bandHelp = (userFile: string): string => `/inspect band off, calm or full sets "band" in ${userFile}.`

// Keyed by the reasons `$.ui.copy` gives; 'unanswered' (a remote app silent for 5 s) arrived in Claude Code 2.1.329
export const COPY_WHY: ReadonlyMap<string, string> = new Map([
  ['no-surface', 'no screen to copy on'],
  ['no-clipboard', 'this terminal has no clipboard path'],
  ['refused', 'the terminal refused it'],
  ['unanswered', 'the app did not answer in time'],
])
export const COPY_WHY_UNKNOWN = 'no reason given'

export const TAB_NAMES: Tab[] = ['now', 'usage', 'agents', 'tools', 'cache', 'timeline', 'plan', 'prompt']

// The most and the fewest columns a failed MCP server's name takes in the Now tab: the reason after it keeps its place
export const MCP_NAME_MAX = 60
export const MCP_NAME_MIN = 8
// The Now tab's lead of a failed MCP server and the gap before its reason
export const MCP_LEAD = '✗ mcp '
export const MCP_GAP = '   '
