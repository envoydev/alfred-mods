// The band's MCP item counts a failed server and never names it: the Now tab names each one and why, under NEEDS A LOOK,
// so the person can act on the count
import { expect, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { PRESENTATION, rows } from '../kit'
import { begin, connected } from '../mcp-session'
import type { McpServer } from '../../hooks/mcp/types'

const PANE = { title: 'Inspect', isFocused: false, bodyColumns: 100, placement: 'dock' as const, scroll: { offset: 0, bodyRows: 30 }, view: {} }
const pane = ($: Engine, columns = PANE.bodyColumns) =>
  $.ui.mount({ plugin: 'alfred-mods', surface: 'terminal', component: 'Pane', requestId: 'inspect', props: { ...PANE, bodyColumns: columns } })
const openNow = ($: Engine) => $.command.run({ command: 'inspect', args: 'now', origin: { kind: 'composer' }, presentation: PRESENTATION })
const failed = (name: string, reason: string): McpServer => ({ name, state: 'failed', reason, since: 0 })

async function nowRows($: Engine, columns?: number): Promise<string[]> {
  await openNow($)
  return rows(await pane($, columns))
}

test('the Now tab names each failed MCP server and why, under NEEDS A LOOK', async ($, on) => {
  await begin($, on, {
    stored: [connected('docs'), failed('svc-alpha', 'failed'), failed('claude.ai Example', 'auth'), failed('svc-gamma', 'denied')],
    tools: ['mcp__docs__a'],
  })
  const lines = await nowRows($)
  const look = lines.findIndex(line => line.startsWith('NEEDS A LOOK'))
  const at = (pattern: RegExp) => lines.findIndex(line => pattern.test(line))
  expect(at(/✗ mcp svc-alpha\s+did not connect/)).toBeGreaterThan(look)
  expect(at(/✗ mcp claude\.ai Example\s+waiting on a login/)).toBeGreaterThan(look)
  expect(at(/✗ mcp svc-gamma\s+held back by a hook/)).toBeGreaterThan(look)
  expect(lines).not.toContain('Nothing needs a look.')
})

test('a connected or loading server is not listed, and no failed one leaves the tab as it was', async ($, on) => {
  await begin($, on, { stored: [connected('docs'), { name: 'slow', state: 'loading', since: 0 }], tools: ['mcp__docs__a'] })
  const lines = await nowRows($)
  expect(lines.some(line => line.includes('✗ mcp'))).toBe(false)
  expect(lines).toContain('Nothing needs a look.')
})

test('a failed server whose name carries control characters is drawn printable', async ($, on) => {
  await begin($, on, { stored: [failed('bad\u001b[31mname', 'failed')], tools: [] })
  const line = (await nowRows($)).find(text => text.includes('✗ mcp')) ?? ''
  expect(line).toMatch(/✗ mcp bad.*name\s+did not connect/)
  expect(line.includes('\u001b')).toBe(false)
})

test('a server not approved, blocked by policy or not listed is named with words, not a code word', async ($, on) => {
  await begin($, on, { stored: [failed('repo-srv', 'unapproved'), failed('org-srv', 'policy'), failed('gone-srv', 'unlisted'), failed('odd-srv', 'novel')], tools: [] })
  const lines = await nowRows($)
  expect(lines.some(line => /✗ mcp repo-srv\s+not approved for this project/.test(line))).toBe(true)
  expect(lines.some(line => /✗ mcp org-srv\s+blocked by your organization's policy/.test(line))).toBe(true)
  expect(lines.some(line => /✗ mcp gone-srv\s+not listed in \/mcp/.test(line))).toBe(true)
  expect(lines.some(line => /✗ mcp odd-srv\s+novel/.test(line))).toBe(true)
})

test('on a narrow pane the name is cut and the reason stays', async ($, on) => {
  const name = 'a-server-with-a-name-much-longer-than-the-pane'
  await begin($, on, { stored: [failed(name, 'failed')], tools: [] })
  const line = (await nowRows($, 44)).find(text => text.includes('✗ mcp')) ?? ''
  expect(line).toMatch(/✗ mcp a-server.*…\s+did not connect$/)
  expect(line.includes(name)).toBe(false)
})
