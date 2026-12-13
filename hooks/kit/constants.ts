// What the mod reads of claude-kit: its settings file, the names in it with the values each takes, and the words the band
// and the Now tab use for them. The file is `.claude/kit/settings.json` at the project root (claude-kit 8af3151).
export const KIT_FILE = '.claude/kit/settings.json'

// A file longer than this is no kit file: the kit's own is under 1 KiB
export const KIT_FILE_MAX_CHARS = 16_384

// The hook event whose added context follows the kit hook's own write of the file
export const KIT_HOOK_EVENT = 'UserPromptSubmit'

export const WHOLE_NUMBER = /^\d+$/

export const KIT_ON = 'on'
export const KIT_OFF = 'off'
export const PASS_SCORE_MIN = 1
export const PASS_SCORE_MAX = 100
export const SCORING_COUNT_MIN = 1
export const SCORING_COUNT_MAX = 10

// The words of `scoringEnd`: the loop stops after its rounds, or runs until the level with a stall count
export const SCORING_END = { rounds: 'rounds', level: 'level' } as const

// The names claude-kit's file carries (claude-kit 64fad2b renamed them to camelCase and added the scoring-end names)
export const KIT_NAMES = {
  autoRun: 'autoRun', scoring: 'scoring', passScore: 'passScore', scoringEnd: 'scoringEnd', scoringRounds: 'scoringRounds', scoringStall: 'scoringStall',
} as const

// A name an earlier kit wrote, read only where the new name is absent or not a good value. `scoring` never changed, and
// the scoring-end names are new: neither has one. `auto_approve` is retired, and is no name the mod knows.
export const KIT_OLD_NAMES: Readonly<Record<string, string>> = {
  autoRun: 'auto_run', passScore: 'pass_score', planModel: 'plan_model', auditModel: 'audit_model', reviewModel: 'review_model',
  implementModel: 'implement_model', searchModel: 'search_model',
}

// The switches take 'on' or 'off'; a model takes one of these names
export const KIT_SWITCH_NAMES: readonly string[] = [KIT_NAMES.autoRun, KIT_NAMES.scoring]

export const KIT_MODEL_NAMES: readonly string[] = ['sonnet', 'opus', 'haiku', 'fable']

// Each model role with the setting that names its model
export const KIT_MODEL_ROLES = [
  ['plan', 'planModel'], ['audit', 'auditModel'], ['review', 'reviewModel'], ['implement', 'implementModel'], ['search', 'searchModel'],
] as const

// What the Now tab calls the kit, and how a setting reads there
export const KIT_SECTION_HEAD = 'CLAUDE-KIT'
export const KIT_SETTING_ROWS = [['auto-run', KIT_NAMES.autoRun], ['scoring', KIT_NAMES.scoring]] as const

// What the band shows where the file sets no scoring end or a bad one: claude-kit's keys `scoringEnd` (default 'rounds'),
// `scoringRounds` (default 3, the rounds of the grading loop, under auto-run too) and `scoringStall` (default 3, the
// stall count of the until-level mode)
export const KIT_SCORING_END = SCORING_END.rounds
export const KIT_SCORING_ROUNDS = 3
export const KIT_SCORING_STALL = 3

// The words that show a scoring end, where the kit and the stack show it the same way
export const SCORING_END_WORDS = { rounds: 'rounds', infinity: '∞', stall: 'stall' } as const
