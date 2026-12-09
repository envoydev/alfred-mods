// The MCP state's named values (spec 2026-11-23, D5)
import type { McpServer } from './types'

// A server still loading this long after its event, with no tools seen and no state to read (the read refused, a build
// with none, a raise a hook holds), leaves the count: nothing tells whether it is connected, off or failed, and it is
// counted again when its tools show (the user, 2026-11-25)
export const SETTLE_MS = 60_000

// The reasons a state read answers that tell the server's own state; any other is a refusal of the read itself, which
// tells nothing of the server
export const SERVER_STATE_REASONS: ReadonlySet<string> = new Set(['failed', 'auth', 'disabled'])
// A server turned off is no part of the count (the user, 2026-11-25)
export const SERVER_OFF_REASON = 'disabled'
// A server the account is not offered answers `failed` with this in its message, at the raise and at every read, while
// /mcp shows it as off; so it is off, not failed. Tied to the engine's own wording after 'did not connect:', so a
// server's own error text that says the same is still a failure. Measured on Claude Code 2.1.332 (2026-11-30) with the built-in
// `claude-artifacts`: 'The MCP server "claude-artifacts" did not connect: Not available for this account right now.'
export const UNOFFERED_MESSAGE = /did not connect: not available for this account/i
// The one reason that message comes with
export const UNOFFERED_REASON = 'failed'
// The tool list is read this often while a server loads and for EARLY_MS after the session starts, else every IDLE_POLL_MS
export const POLL_MS = 5_000
export const EARLY_MS = 120_000
export const IDLE_POLL_MS = 30_000

export const INITIAL_SERVERS: McpServer[] = []

// A tool of an MCP server is `mcp__<server>__<tool>`
export const TOOL_PREFIX = 'mcp__'
export const TOOL_SEPARATOR = '__'
// The characters a tool's name spells as `_`
export const NAME_UNSAFE = /[^A-Za-z0-9_-]/g
export const PLUGIN_SEPARATOR = ':'

// The band's item: `mcp ◐ <connected>/<total>`, `mcp ✓ <total>` or `mcp ✗ <failed> · ✓ <connected>`
export const ITEM_LABEL = 'mcp'
export const GLYPH = { loading: '◐', connected: '✓', failed: '✗' } as const
export const ITEM_JOIN = ' · '

// The reason kept for a connect a hook beneath denied, which carries none of its own
export const DENIED_REASON = 'denied'

// The Now tab's words for why a server failed; a reason not named here is drawn as it is
export const FAILED_REASON_TEXT: Readonly<Record<string, string>> = {
  failed: 'did not connect', auth: 'waiting on a login', [DENIED_REASON]: 'held back by a hook',
  unapproved: 'not approved for this project', policy: "blocked by your organization's policy", unlisted: 'not listed in /mcp',
}

// `next.origin.plugin` of the engine's own raise: another plugin's `$.mcp.connect` carries its own name
export const ENGINE_ORIGIN = 'engine'

// Where Claude Code records the servers turned off (code.claude.com/docs/en/mcp, 'Disable a server without removing it',
// and settings-reference, read 2026-11-25): per project in the global config, `disabledMcpServers` for a server that
// is on by default and `enabledMcpServers` for a built-in that is off by default; in any settings file,
// `disabledMcpjsonServers` for a rejected .mcp.json server and `deniedMcpServers` entries that name one, and
// `disableClaudeAiConnectors`, which turns every claude.ai connector off
export const CONFIG_PROJECTS_KEY = 'projects'
export const PROJECT_OFF_KEY = 'disabledMcpServers'
export const PROJECT_ON_KEY = 'enabledMcpServers'
export const SETTINGS_OFF_KEY = 'disabledMcpjsonServers'
export const SETTINGS_DENIED_KEY = 'deniedMcpServers'
// Claude Code 2.1.332 settings schema, read 2026-11-29: 'When true in any settings source, claude.ai MCP cloud connectors
// are not auto-fetched or connected ... Any-source-true wins: a project can opt out, but a project-level false cannot
// override a user-level true.'
export const SETTINGS_CONNECTORS_OFF_KEY = 'disableClaudeAiConnectors'
// The name Claude Code gives a claude.ai connector, such as 'claude.ai Notion'
export const CONNECTOR_PREFIX = 'claude.ai '
export const DENIED_NAME_FIELD = 'serverName'
// The built-in servers that are off until the project opts in; the docs name `computer-use`
export const DEFAULT_OFF_SERVERS: readonly string[] = ['computer-use']
