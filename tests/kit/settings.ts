// claude-kit's settings file as the kit keeps it (`.claude/kit/settings.json`): all eleven names the mod reads, with
// autoRun and scoring on and the scoring end at its defaults. Every expected value in the kit tests is read off it.
export const SETTINGS = {
  autoRun: 'on', planModel: 'opus', auditModel: 'opus', reviewModel: 'opus', implementModel: 'sonnet', searchModel: 'haiku',
  passScore: 90, scoring: 'on', scoringEnd: 'rounds', scoringRounds: 3, scoringStall: 3,
}
export const SETTINGS_TEXT = `${JSON.stringify(SETTINGS, null, 2)}\n`
export const SETTINGS_PATH = '.claude/kit/settings.json'

// The same names as the mod keeps them once read
export const KIT_VALUES: Record<string, string | number> = { ...SETTINGS }
