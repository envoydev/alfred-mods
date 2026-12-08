import { expect, test } from 'claude-code/testing'

import { effectsImports, logicFindings, orderFindings, ORDER } from '../../scripts/import-order-rules'

const UP = "import { x } from '../band/effects'\n"

test('an import down the order passes', () => {
  const imports = effectsImports('hooks/band/effects.ts', "import { readLive } from '../session/effects'\n")
  expect(imports.length).toBe(1)
  expect(imports[0]).toMatchObject({ from: 'band', to: 'session', line: 1 })
  expect(orderFindings(imports, ORDER, [])).toEqual([])
})

test('an import up the order fails with file, line and folders', () => {
  const imports = effectsImports('hooks/session/effects.ts', UP)
  expect(orderFindings(imports, ORDER, [])).toEqual(['hooks/session/effects.ts:1: session imports band, later in the order'])
})

test('a multi-line import and an export-from are seen', () => {
  const source = "import {\n  a,\n  b,\n} from '../band/effects'\nexport { c } from '../band/effects'\n"
  const imports = effectsImports('hooks/session/effects.ts', source)
  expect(imports.map((entry) => entry.line)).toEqual([1, 5])
})

test('an import type and a type-only list are not value imports', () => {
  expect(effectsImports('hooks/session/effects.ts', "import type { A } from '../band/effects'\n")).toEqual([])
  expect(effectsImports('hooks/session/effects.ts', "import { type A, type B } from '../band/effects'\n")).toEqual([])
  expect(effectsImports('hooks/session/effects.ts', "import { type A, b } from '../band/effects'\n").length).toBe(1)
})

test('a known import passes and a stale known entry fails', () => {
  const known = [{ from: 'session', to: 'band', task: 3 }]
  expect(orderFindings(effectsImports('hooks/session/effects.ts', UP), ORDER, known)).toEqual([])
  const stale = orderFindings([], ORDER, known)
  expect(stale.length).toBe(1)
  expect(stale[0]).toContain('stale known entry')
})

test('an import of a folder the order does not name fails', () => {
  const imports = effectsImports('hooks/session/effects.ts', "import { x } from '../nowhere/effects'\n")
  expect(orderFindings(imports, ORDER, []).length).toBe(1)
  const from = effectsImports('hooks/nowhere/effects.ts', "import { x } from '../session/effects'\n")
  expect(orderFindings(from, ORDER, []).length).toBe(1)
})

test('a logic file that imports an effects file fails', () => {
  expect(logicFindings('hooks/band/format.ts', "import { x } from './effects'\n").length).toBe(1)
  expect(logicFindings('hooks/band/format.ts', "import { x } from './types'\n")).toEqual([])
  expect(logicFindings('hooks/band/effects.ts', "import { x } from './effects'\n")).toEqual([])
})

test('a comment inside an import list does not hide the statement', () => {
  const line = effectsImports('hooks/session/effects.ts', "import {\n  a, // why\n} from '../band/effects'\n")
  expect(line.length).toBe(1)
  expect(line[0]).toMatchObject({ from: 'session', to: 'band', line: 1 })
  const block = effectsImports('hooks/session/effects.ts', "import { a /* x */ } from '../band/effects'\n")
  expect(block.length).toBe(1)
  expect(logicFindings('hooks/band/format.ts', "import {\n  x, // note\n} from './effects'\n").length).toBe(1)
})

test('a comment does not move the line of a later import, and a URL in a string is not a comment', () => {
  const source = "/* one\n two */\nconst url = 'http://x'\nimport { a } from '../band/effects' // tail\n"
  expect(effectsImports('hooks/session/effects.ts', source).map((entry) => entry.line)).toEqual([4])
  expect(effectsImports('hooks/session/effects.ts', "import { a } from '../band/effects'\nconst u = \"//\"\nimport { b } from '../view/effects'\n").length).toBe(2)
})

test('a bare side-effect import counts as a value import', () => {
  const imports = effectsImports('hooks/session/effects.ts', "import '../band/effects'\n")
  expect(imports.length).toBe(1)
  expect(imports[0]).toMatchObject({ from: 'session', to: 'band', line: 1 })
  expect(logicFindings('hooks/band/format.ts', "import './effects'\n").length).toBe(1)
  expect(effectsImports('hooks/session/effects.ts', "const m = import('../band/effects')\n")).toEqual([])
})

test('a path that leaves hooks and comes back names its folder', () => {
  const imports = effectsImports('hooks/session/effects.ts', "import { x } from '../../hooks/band/effects'\n")
  expect(imports.length).toBe(1)
  expect(imports[0]).toMatchObject({ from: 'session', to: 'band' })
})

test('an effects path the check cannot place gives a finding', () => {
  const imports = effectsImports('hooks/session/effects.ts', "import { x } from '../a/b/effects'\n")
  expect(orderFindings(imports, ORDER, []).length).toBe(1)
  const other = effectsImports('hooks/session/effects.ts', "import { x } from 'pkg/effects'\n")
  expect(orderFindings(other, ORDER, []).length).toBe(1)
  expect(effectsImports('hooks/session/effects.ts', "import type { x } from '../a/b/effects'\n")).toEqual([])
})

test('the order names every effects folder once', () => {
  expect(new Set(ORDER).size).toBe(ORDER.length)
  expect(ORDER.length).toBe(34)
})
