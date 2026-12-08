// The trace a scripted session left on the base of the hooks restructure (2026-11-13): every later task leaves it as is,
// but the `prompt` record's two writes (a main turn's start and a start-over's reset), added 2026-11-19, and the `account` atom's two (its first write at a start and at a start-over, 2026-11-20) and the `transcript` reader's one (a start-over's reset, 2026-11-24), and the effort guess's one `session` write at a start and at a start-over, added 2026-11-25, and the `stack` read after each prompt's hooks with the `handoff` write it brings, added 2026-12-08
export const GOLDEN: null | Record<string, string[]> = {
  state: [
    'rec', 'quiet', 'band', 'handoff', 'account', 'stack', 'handoff', 'usage', 'session', 'session', 'session', 'session', 'cache', 'plans',
    'stack', 'handoff', 'session', 'plans', 'session', 'credit', 'stack', 'session', 'handoff', 'prompt', 'live', 'session', 'totals', 'cache', 'usage',
    'live', 'stats', 'live', 'session', 'session', 'agents', 'credit', 'turns', 'session', 'live', 'usage', 'usage', 'pace',
    'handoff', 'handoff', 'session', 'cache', 'view', 'failures', 'session', 'plans', 'tick', 'tick', 'tick', 'tick',
    'usage', 'tick', '-- clear', 'stats', 'failures', 'turns', 'live', 'usage', 'totals', 'session', 'view', 'pace',
    'agents', 'cache', 'tick', 'plans', 'credit', 'tasks', 'rec', 'quiet', 'handoff', 'stack', 'blockers', 'parts',
    'loops', 'prompt', 'transcript', 'rec', 'quiet', 'band', 'handoff', 'account', 'stack', 'handoff', 'plans', 'usage', 'session', 'session', 'session', 'session',
    'cache', 'session', 'stack', 'handoff', 'session', 'plans'
  ],
  toasts: [

  ],
  statuses: [
    '(clear)'
  ],
  store: [
    'set cost-last:s1', 'set cost:<day>:s1', 'set cost-last:s1', 'set usage:windows', 'set cost-last:s2'
  ],
  invalidates: [

  ],
  opened: [
    'inspect'
  ],
}
