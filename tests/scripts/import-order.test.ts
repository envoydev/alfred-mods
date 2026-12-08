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

test('the order names every effects folder once', () => {
  expect(new Set(ORDER).size).toBe(ORDER.length)
  expect(ORDER.length).toBe(34)
})
