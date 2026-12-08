// dist/register.mjs is the module an install loads; the tests run hooks/register.ts. This pins that the bundle wires the
// same hooks: the same events and matchers, in the same order, for each value of the option that leaves hooks out.
import { expect, test } from 'claude-code/testing'

import { register as sourceRegister } from '../../hooks/register'
import { register as bundleRegister } from '../../dist/register.mjs'

type Wiring = { event: unknown; matcher: unknown; hasCatch: boolean }

// An `on` that records each registration and returns the object a registration gives back, with its `.catch`
function wiringOf(register: unknown, options: Record<string, unknown>): Wiring[] {
  const wiring: Wiring[] = []
  const on = (event: unknown, ...rest: unknown[]) => {
    const registration = { catch: () => registration }
    wiring.push({ event, matcher: rest.length > 1 ? rest[0] : null, hasCatch: false })
    const last = wiring[wiring.length - 1]
    registration.catch = () => {
      if (last !== undefined) last.hasCatch = true
      return registration
    }
    return registration
  }
  ;(register as (on: unknown, options: Record<string, unknown>) => void)(on, options)
  return wiring
}

for (const options of [{}, { leave_out_skipped_hooks: true }]) {
  test(`the bundle registers the same events and matchers as the source, in order (${JSON.stringify(options)})`, () => {
    const source = wiringOf(sourceRegister, options)
    expect(source.length).toBeGreaterThan(20)
    expect(wiringOf(bundleRegister, options)).toEqual(source)
  })
}
