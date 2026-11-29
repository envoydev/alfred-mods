// The MCP servers turned off, read from Claude Code's own records (code.claude.com/docs/en/mcp, 'Disable a server
// without removing it', and settings-reference, read 2026-11-25): the project's `disabledMcpServers` and
// `enabledMcpServers` in the global config, and `disabledMcpjsonServers`, `deniedMcpServers` and
// `disableClaudeAiConnectors` in any settings file (a true in any file turns every claude.ai connector off; settings
// schema, Claude Code 2.1.332, read 2026-11-29)
import { expect, test } from 'claude-code/testing'

import { offServerNames, offServerPrefixes, withoutOff } from '../../hooks/mcp/off'
import type { McpServer } from '../../hooks/mcp/types'

const ROOT = '/work/app'
const config = (entry: Record<string, unknown>, key = ROOT): string => JSON.stringify({ projects: { [key]: entry, '/work/other': { disabledMcpServers: ['admtools'] } } })
const off = (text: string | null, layers = {}) => [...offServerNames({ configText: text, root: ROOT, layers })].sort()

test("the project's disabledMcpServers are off, another project's are not", () => {
  expect(off(config({ disabledMcpServers: ['files', 'claude.ai Slack'] }))).toEqual(['claude.ai Slack', 'computer-use', 'files'])
})

test('computer-use is off unless the project lists it in enabledMcpServers', () => {
  expect(off(config({}))).toEqual(['computer-use'])
  expect(off(config({ enabledMcpServers: ['computer-use'] }))).toEqual([])
  expect(off(null)).toEqual(['computer-use'])
  expect(off('{ broken')).toEqual(['computer-use'])
})

test('the project key matches with a trailing slash or Windows separators', () => {
  expect(off(config({ disabledMcpServers: ['files'] }, '/work/app/'))).toContain('files')
  const windows = offServerNames({ configText: config({ disabledMcpServers: ['files'] }, 'C:/work/app'), root: 'C:\\work\\app', layers: {} })
  expect([...windows]).toContain('files')
})

test('disabledMcpjsonServers and the names in deniedMcpServers count from any settings file; other entries are ignored', () => {
  const layers = {
    local: { disabledMcpjsonServers: ['db'] }, user: { deniedMcpServers: [{ serverName: 'web' }, { serverUrl: 'https://x/*' }, 'bad'] },
    project: { disabledMcpjsonServers: 'not a list', disabledMcpServers: ['ignored-here'] },
  }
  expect(off(config({ enabledMcpServers: ['computer-use'] }), layers)).toEqual(['db', 'web'])
})

test('withoutOff drops a server named off, matched exactly', () => {
  const servers: McpServer[] = [{ name: 'files', state: 'connected', since: 0 }, { name: 'plugin:p:files', state: 'connected', since: 0 }]
  expect(withoutOff(servers, new Set(['files']), []).map(s => s.name)).toEqual(['plugin:p:files'])
  expect(withoutOff(servers, new Set(), [])).toBe(servers)
})

test('a server whose tools show is kept, whatever the records say: a record the mod could not read must not hide it', () => {
  const servers: McpServer[] = [{ name: 'computer-use', state: 'connected', since: 0 }, { name: 'gone', state: 'connected', since: 0 }]
  expect(withoutOff(servers, new Set(['computer-use', 'gone']), ['computer-use']).map(s => s.name)).toEqual(['computer-use'])
})

test('a server the tool list seeded is matched by its name as a tool spells it', () => {
  const seeded: McpServer[] = [{ name: 'plugin_p_files', state: 'connected', since: 0, isSeeded: true }, { name: 'claude_ai_Slack', state: 'connected', since: 0, isSeeded: true }]
  expect(withoutOff(seeded, new Set(['plugin:p:files', 'claude.ai Slack']), [])).toEqual([])
})

test('a session started in a subfolder takes the nearest project above it', () => {
  const text = JSON.stringify({ projects: { '/work': { disabledMcpServers: ['far'] }, '/work/app': { disabledMcpServers: ['near'] } } })
  const off = offServerNames({ configText: text, root: '/work/app/packages/web', layers: {} })
  expect([...off].sort()).toEqual(['computer-use', 'near'])
  expect([...offServerNames({ configText: text, root: '/workshop', layers: {} })]).toEqual(['computer-use'])
})

test('a default-off built-in in the opt-out list is ignored, as Claude Code ignores it', () => {
  expect(off(config({ disabledMcpServers: ['computer-use'], enabledMcpServers: ['computer-use'] }))).toEqual([])
})

const NOTION: McpServer = { name: 'claude.ai Notion', state: 'failed', reason: 'auth', since: 0 }
const KEPT: McpServer[] = [NOTION, { name: 'notion', state: 'connected', since: 0 }, { name: 'plugin:p:files', state: 'connected', since: 0 }]

test('disableClaudeAiConnectors true in the user layer turns the claude.ai connectors off, and only those', () => {
  const prefixes = offServerPrefixes({ user: { disableClaudeAiConnectors: true } })
  expect(prefixes).toEqual(['claude.ai '])
  expect(withoutOff(KEPT, new Set(), [], prefixes).map(s => s.name)).toEqual(['notion', 'plugin:p:files'])
})

test('the key false or absent turns nothing off, so a connector that really failed stays', () => {
  expect(offServerPrefixes({ user: { disableClaudeAiConnectors: false } })).toEqual([])
  expect(offServerPrefixes({ user: {}, project: {} })).toEqual([])
  expect(offServerPrefixes({})).toEqual([])
  expect(withoutOff(KEPT, new Set(), [], [])).toBe(KEPT)
})

test('true in any layer wins: a false in the project and local layers does not override it', () => {
  expect(offServerPrefixes({ user: { disableClaudeAiConnectors: true }, project: { disableClaudeAiConnectors: false }, local: { disableClaudeAiConnectors: false } })).toEqual(['claude.ai '])
  expect(offServerPrefixes({ project: { disableClaudeAiConnectors: true } })).toEqual(['claude.ai '])
})

test('a layer that is no object, or a value that is no boolean, turns nothing off', () => {
  expect(offServerPrefixes({ user: '{ broken', project: null, local: undefined })).toEqual([])
  expect(offServerPrefixes({ user: { disableClaudeAiConnectors: 'true' }, project: { disableClaudeAiConnectors: 1 } })).toEqual([])
})

test('a seeded connector is dropped by its tool spelling, and one whose tools show stays', () => {
  const seeded: McpServer[] = [{ name: 'claude_ai_Notion', state: 'connected', since: 0, isSeeded: true }]
  expect(withoutOff(seeded, new Set(), [], ['claude.ai '])).toEqual([])
  const shown: McpServer[] = [{ name: 'claude.ai Notion', state: 'connected', since: 0 }]
  expect(withoutOff(shown, new Set(), ['claude_ai_Notion'], ['claude.ai '])).toBe(shown)
})
