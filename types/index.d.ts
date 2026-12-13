// The alfred-mods's $.state contract: every value the hooks module keeps for the session. It imports nothing:
// `claude plugin validate` refuses an import here (checked 2026-11-13), so each folder's types.ts re-exports its own.
export type Outcome = 'ok' | 'error' | 'denied' | 'blocked' | 'refused'
export type ToolStat = { calls: number; ok: number; failed: number; stopped: number }
export type Failure = {
  id: string; at: number; tool: string; target: string
  outcome: Exclude<Outcome, 'ok'>; reason: string; detail: string; count: number; isNew: boolean
  // The hook script that blocked the call (spec C6); absent in a row an earlier version kept
  blockedBy?: string | null
  // Its number for '/inspect show <n>', counting up through the session and never changed, so a failure that lands
  // while a turn runs moves no other row's; absent in a row an earlier version kept
  failureNumber?: number
}
export type TurnEnd = 'answer' | 'aborted' | 'refusal' | 'error'
export type Turn = {
  turnNumber: number; turnId: string; promptAt: number | null; replyAt: number; durationMs: number
  tokensIn: number; tokensOut: number; toolCalls: number; toolFailures: number
  contextPercent: number | null; endReason: TurnEnd
  // The session's spend while the turn ran, agents included (spec C4); absent in a turn an earlier version kept
  spendUsd?: number | null
}
// Every main-loop call in flight, oldest first
export type RunningCall = { id: string; tool: string; label: string; startedAt: number }
export type Live = {
  turnId: string | null; startedAt: number | null; toolCalls: number; toolFailures: number; runningCalls: RunningCall[]; promptAt: number | null
}
export type RateWindow = { kind: string; percentUsed: number; resetsAt: string | null }
export type Usage = {
  contextTokens: number | null; contextWindow: number | null; contextPercent: number | null; startedAt: number | null
  rateWindows: RateWindow[]; costUsd: number | null; todayUsd: number | null; readingAt: number
  // When the windows shown were read by an earlier session, until this one's first reading with windows; absent after
  rateWindowsAt?: number
}
export type Totals = { input: number; output: number; cacheRead: number; cacheWrite: number; stepOutput: number; stepMs: number }
// A prompt the person entered that no turn has answered yet, by a fingerprint of its text, never the text
export type WaitingPrompt = { at: number; fingerprint: string }
// Where the session works (the user, 2026-11-11)
export type Place = { project: string; folder?: string; branch: string | null; changes?: { added: number; removed: number }; sync?: { ahead: number; behind: number } }
export type Session = {
  model: string | null; effort: string | null; compactions: number; lastCompactAt: number | null
  // Where the effort came from: 'guess', worked out from the settings before a request told it, or 'step', the level the
  // main loop's last request carried (null where it carried none); absent before either
  effortFrom?: 'guess' | 'step'
  lastPromptAt: number | null; lastReplyAt: number | null; turnCount: number; waitingPrompts: WaitingPrompt[]
  // The main loop's settled tool calls this session
  mainToolCalls: number
  // The skills the main loop loaded into its context this conversation, by name, with how many times; absent before one
  loadedSkills?: Record<string, number>
  // The folder holding the repository (or the working folder outside one) and its branch, read at start and every 30 s
  // `project`: the session's project root's name; `folder`: where Claude works when not that root, from it, or
  // '…/<name>' outside it; `branch`: the branch of the repository holding that folder
  // `changes`: the repository's uncommitted lines against HEAD, a new untracked file's lines as added; absent until
  // read, or when git refused
  // `sync`, commits ahead of and behind the branch's upstream as of the last fetch; absent with no upstream
  place?: Place
  // Claude Code's version, read at start
  version?: string
  // A resumed or branched conversation: it holds skills loaded before the mod watched it, which no API lists
  isResumed?: boolean
  // The agents dispatched this conversation, by type, with how many; keys in the order of each type's first dispatch,
  // absent before the first (spec 2026-11-11, D3)
  agentTypes?: Record<string, number>
  // The rules the main context loaded by path this conversation (classic.InstructionsLoaded), in load order, one entry
  // per key; a compaction keeps them, as Claude Code re-attaches them (spec 2026-11-11, D4; 2026-11-23, D1)
  pathRuleKeys?: RuleEntry[]
  // Declared for a value an older build stored: base names, no longer written
  pathRules?: string[]
}
export type Tab = 'now' | 'usage' | 'agents' | 'tools' | 'cache' | 'timeline' | 'plan' | 'prompt'
// `pinnedPlan`: the plan `/inspect plan <name>` pinned, shown while its file parses
export type View = { tab: Tab; expandedIds: string[]; pinnedPlan: string | null }
export type PacePoint = { at: number; percent: number }
export type Pace = Record<string, { resetsAt: string | null; points: PacePoint[]; toastedMarks: number[] }>
// The engine's AgentStatus, copied: a contract imports nothing
export type AgentStatus = 'pending' | 'running' | 'waiting' | 'idle' | 'completed' | 'failed' | 'killed'
// An agent seen at its spawn. Its prompt is never kept: only the values of its `plan:` and `task:` lines.
export type AgentRow = {
  id: string; parentId: string | null; type: string; description: string
  plan: string | null; task: string | null; isTeammate: boolean
  model: string; effort: string | null; status: AgentStatus; isListed: boolean
  startedAt: number; endedAt: number | null
  action: string | null; report: string | null; contextTokens: number | null
  tools: Record<string, ToolStat>
  // The last step's stop reason, `max_tokens` when the agent was cut off (spec C4); absent in a row an earlier version
  // kept
  lastStop?: string | null
}
// A model loop no spawn announced (spec C3): its steps and output tokens, first and last step, and whether its
// turn.complete came
export type Loop = { id: string; steps: number; outputTokens: number; firstAt: number; lastAt: number; isDone: boolean }
export type CacheTier = '5m' | '1h'
// Read off the 5h and 7d windows: within the plan's usage, on usage credits, or neither window (off a subscription)
export type Billing = 'plan' | 'credits' | 'other'
export type CacheCounts = { read: number; write: number; input: number }
// What the variables and settings choose; `from` names the variable or key that pinned the tier.
// `isIdleSurface`: the session draws on a surface where Claude Code compacts an idle conversation itself - the terminal,
// VS Code's chat panel or the desktop app's Code tab, when the session runs on the machine or over SSH (settings-reference, `idleCompaction`, read
// 2026-11-19).
export type CacheConfig = { pin: { tier: CacheTier; from: string } | null; isIdleCompactOff: boolean; idleMinTokens: number; isIdleSurface: boolean }
// A level of effort, lowest first in Claude Code's order
export type EffortLevel = 'low' | 'medium' | 'high' | 'xhigh' | 'max'
// The level a /effort kept for the session alone (max), on any model; a reload keeps it, as Claude Code does
export type EffortPickState = { sessionLevel: EffortLevel | null }

export type Cache = {
  // The last model switch's report, and the billing it was made under
  tier: CacheTier | null; tierAt: number | null; tierBilling: Billing | null
  config: CacheConfig
  ratePerToken: number | null; rateModel: string | null
  lastRequestAt: number | null; lastRequest: CacheCounts | null; sessionCounts: CacheCounts
  toastedForRequestAt: number | null
}

// A plan file and a scores file, as the README's 'Plan and score files' contract gives them; times in epoch ms
export type StepStatus = 'pending' | 'in_progress' | 'done' | 'failed' | 'blocked' | 'skipped'
export type PlanStep = { id: string; title: string; status: StepStatus; estimateMin: number | null; startedAt: number | null; doneAt: number | null }
export type PlanChange = {
  at: number | null; kind: 'created' | 'step_added' | 'step_changed' | 'step_removed' | 'integrated'
  source: 'user' | 'claude'; step: string | null; note: string | null
}
// A step's working time, every session's summed; shared when a turn was split among several running steps
export type StepTime = { ms: number; isShared: boolean }
// A loop's working time since its turn began: the main loop's, or an agent's by its id. `namedSteps`: the main
// slice's `<plan>:<step>` marks, one per agent naming a step that was live during the turn; `openWaits`: its all-wait
// calls still open, by call id, with their start
export type Slice = { openedAt: number; waitMs: number; namedSteps: string[]; openWaits?: Record<string, number> }
// The open slices, and this session's step and overhead totals by their $.store key
export type Credit = { slices: Record<string, Slice>; sessionTimes: Record<string, StepTime> }
// `approvedAt` and `completedAt` come from Alfred Code's status.json only: null until approved, or while open
export type Plan = {
  title: string; updatedAt: number | null; steps: PlanStep[]; changes: PlanChange[]
  approvedAt?: number | null; completedAt?: number | null
}
export type Severity = 'BLOCKER' | 'MATERIAL' | 'MINOR'
export type Finding = { id: string | null; text: string; severity: Severity | null; status: 'open' | 'fixed' | 'improved' | 'wontfix' | null; by: string | null }
// `counts`: the findings per severity as Alfred Code's scoring.json gives them, in place of the findings themselves
export type ScoreRound = {
  round: number; at: number | null; total: number; criteria: Record<string, number>; findings: Finding[]
  counts?: Partial<Record<Severity, number>>
}
// `released`, from Alfred Code's scoring.json only: the round whose draft was kept, its total the score; null while
// grading runs
export type Scores = {
  subject: { kind: 'plan' | 'diagnosis' | 'reply'; ref: string }; updatedAt: number | null; scale: number; rounds: ScoreRound[]
  released?: number | null
  // true when Alfred Code withheld the plan (scoring.json status 'withheld'); absent otherwise
  isWithheld?: boolean
}
// A file of the folder as last read: its last good parse, kept while a newer read fails
// `isNamed`: the plan Alfred Code's status file names this session; `path`: the file it was read from, where a name is
// in two folders
export type Watched<T> = { name: string; mtimeMs: number; size: number; value: T | null; isInvalid: boolean; isNamed?: boolean; path?: string }
// The folder's plans and scores; every session's step times summed per plan; when each plan finished this session;
// the notes and finishes already seen; and when this session began, which a plan's file must be written after to run
export type Plans = {
  planFiles: Watched<Plan>[]; scoreFiles: Watched<Scores>[]
  stepTimes: Record<string, Record<string, StepTime>>; overheadMs: Record<string, number>
  finishedAt: Record<string, number>; toastedKeys: string[]; watchedSince: number | null
  // The Alfred Code plan folder read with them, by its name: the one the status file names, or the one it let go
  // finished, for 10 minutes (alfred-code's plan folder contract)
  alfredFolder: { name: string; folder: string } | null
}
// A main-loop task list item, from TaskCreate, TaskUpdate or TodoWrite: its subject is a tool input, kept in $.state
// only; `workedMs`, the working time credited to it while in progress
export type TaskItem = { id: string; subject: string; status: 'pending' | 'in_progress' | 'completed'; workedMs: number }
// REC's level: off, on (keys, emails, phones, private words) or strict (also the account, home paths and $ amounts)
export type RecLevel = 'off' | 'on' | 'strict'
// What surfaces redraw on: the level, the word count and the pane's last refusal, never the words themselves
export type RecState = { level: RecLevel; wordCount: number; note: string | null }
// "quiet": compact tool rows on or off, from the settings files (spec settings-values S2)
export type Quiet = { isOn: boolean }
// "band": the full band with its info line, calm, its two lines, or off, none, from the settings files
export type BandMode = 'full' | 'calm' | 'off'
// `isToolsOpen`: the full band's detail rows are open ("bandRows"); `isUnder`: the band draws under the input on the
// terminal ("bandPlace": "under", spec 2026-11-11 band-under U1), set only while under
export type BandSetting = { mode: BandMode; isToolsOpen?: boolean; isUnder?: boolean }
// F8: the stored mode and threshold; `compactPoint`, the tokens where Claude Code compacts by itself; `handledStep`,
// the highest step handled; `lastSave`, the last save's time and result; `stackStatus`, the stack's status file as last
// read
export type HandoffMode = 'ask' | 'auto' | 'off'
export type SaveResult = { at: number; isOk: boolean; reason: string | null }
export type Handoff = {
  mode: HandoffMode; threshold: number; compactPoint: number | null; handledStep: number | null; isAskUp: boolean
  lastSave: SaveResult | null; stackStatus: { state: 'none' | 'stood-down' | 'ignored'; reason: string | null }
}

// The stack's status file past Phase 4's fields (Phase 5): `state` none (no file), used, or ignored with `reason`;
// `null` is unknown, but a file's own `resumeAt: null` sets `hasNoOffer`; `ignoredFields`, the fields that failed
// their rule.
// The resume prompt's text is never here: module memory only, `hasPrompt` says whether it is known.
export type FullContext = 'fresh-session' | 'compact' | 'off'
// How scoring ends (claude-kit's `scoringEnd`, the stack's scorer `end`): after its rounds, or when the score reaches the level
export type ScoringEnd = 'rounds' | 'level'
// The scorer of the stack's status file: `end` is 'level' only where the file says so with a whole `stall` from 1 to 10, which
// `stall` then holds; else `end` is 'rounds' and `stall` null
export type StackScorer = { on: boolean; level: number; rounds: number; end: ScoringEnd; stall: number | null }
// Auto-compact as the stack reports it (alfred-code's status file, schema 1, add-only): `on` while the project's
// ALFRED_CODE_AUTO_COMPACT or auto-run is on, `at` Claude Code's compaction point for the session's model, null unknown
export type StackAutoCompact = { on: boolean; at: number | null }
export type Stack = {
  state: 'none' | 'used' | 'ignored'; reason: string | null
  fullContext: FullContext | null; model: string | null; window: number | null; resumeAt: number | null; hasNoOffer: boolean
  autoRun: boolean | null; scorer: StackScorer | null; autoCompact: StackAutoCompact | null; hasPrompt: boolean
  // The plan folder the session works on, relative to the project root, no trailing slash (alfred-code's plan folder contract)
  plan: string | null
  updatedAt: number | null; readAt: number | null; ignoredFields: string[]
}

// What fills the context (spec C1), from the last breakdown read: `breakdownAt` null before one. Categories of kind
// `used` only; plugins by name, from their agents and skills; memory files named inside the project, else by type and
// base name.
export type PartsPlugin = { name: string; agents: number; agentTokens: number; skills: number; skillTokens: number }
export type Parts = {
  breakdownAt: number | null; categories: { name: string; tokens: number }[]; plugins: PartsPlugin[]
  memory: { files: number; tokens: number; top: { name: string; tokens: number }[] }
  // The skill listing: the skills it carries, of the session's, and its tokens; absent when the breakdown has none
  skills?: SkillListing
  // The rule files the breakdown lists, loaded at start, in its order, one entry per key (spec 2026-11-11, D4;
  // 2026-11-23, D1)
  rules?: RuleEntry[]
}
// A rule file: `key` names it without a home folder or user name (its path relative to the project root, `..` for
// one above it, else `<type>:<base name>`), `label` is what the band draws (`name`, or `child:name` below the root)
export type RuleEntry = { key: string; label: string }
export type SkillListing = { listed: number; total: number; tokens: number }

// claude-kit's settings file (`.claude/kit/settings.json`) as the mod reads it: each name the mod knows whose value is
// good, under the new name of each key (the file's old name is read only as a fallback) - a switch is 'on' or 'off', a model
// a model name, the pass score, `scoringRounds` and `scoringStall` whole numbers, `scoringEnd` 'rounds' or 'level'
export type KitValues = Record<string, string | number>
// `values`, null while there is no kit data: no file, one that cannot be read, or one that is no object
export type KitState = { values: KitValues | null }

// What a main turn's requests carried for the model: each part is one `prompt.attachment`, kept as the engine's answer
// resolved it. `chars` is the full length, `text` at most MAX_PART_CHARS of it. `startedAt` is null before the
// process's first main turn; `typedChars` is the typed prompt's length, never its text; `dropped` counts the oldest
// parts the cap pushed out.
export type PromptOrigin = 'engine' | 'hook' | 'plugin'
export type PromptPart = { type: string; origin: PromptOrigin; event: string | null; chars: number; text: string; isLeftOut: boolean; at: number }
export type PromptRecord = { startedAt: number | null; typedChars: number | null; parts: PromptPart[]; dropped: number }

// What the band shows for the signed-in account, from the global config's oauthAccount: 'Personal' for a free, Pro or
// Max type, else the organization's name; null when unknown (a token login, no config, a read that failed). `kind` is the
// plan from `organizationType`: Team, Enterprise or Personal, null for any other or none. Nothing else of that file is kept.
export type AccountKind = 'Team' | 'Enterprise' | 'Personal'
export type Account = { org: string | null; kind: AccountKind | null }

// Where the transcript reader stands in the main conversation's transcript file: the session id it reads for, the byte
// offset of the next line start, and whether it is inside a line past one chunk, which it drops to the next newline.
// The file's path is asked of the engine at each run and never kept: it holds the home folder. `startedAtTail` is whether
// this conversation's first read began at the file's tail, so earlier rules are not counted; `hasReachedEnd` whether a
// read of it has reached the file's end (an unfinished last line included) since it began.
export type TranscriptReader = { sessionId: string | null; offset: number; isInLongLine: boolean; startedAtTail: boolean; hasReachedEnd: boolean }

// The skip ask (spec 2026-11-23, D3): `isSkipped` once the transcript showed a skip notice for this plugin, `isAskUp`
// while the band asks whether to leave the skipped hooks out
export type SkipAsk = { isSkipped: boolean; isAskUp: boolean }

// One MCP server the session joined (spec 2026-11-23, D5): `name` as the engine's mcp.connect event spelled it, or the
// part of a tool's name between `mcp__` and the next `__` for one only the tool list showed; `reason` is a refusal's word,
// set while `failed`; `since` is when the event came or the tool list first showed it; `isSeeded` is true for an entry
// only the tool list showed, which a later event for the same short name replaces. The name is never drawn.
export type McpServer = { name: string; state: 'loading' | 'connected' | 'failed'; reason?: string; since: number; isSeeded?: boolean; isPassed?: boolean }

declare module 'claude-code' {
  interface PluginState {
    'alfred-mods': {
      stats: Shaped<Record<string, ToolStat>>; failures: Shaped<Failure[]>; turns: Shaped<Turn[]>
      live: Shaped<Live>; usage: Shaped<Usage>; totals: Shaped<Totals>; session: Shaped<Session>
      view: Shaped<View>; pace: Shaped<Pace>; agents: Shaped<AgentRow[]>; cache: Shaped<Cache>; tick: number
      plans: Shaped<Plans>; credit: Shaped<Credit>; tasks: Shaped<TaskItem[]>; rec: Shaped<RecState>; quiet: Shaped<Quiet>; handoff: Shaped<Handoff>
      band: Shaped<BandSetting>
      stack: Shaped<Stack>
      kit: Shaped<KitState>
      prompt: Shaped<PromptRecord>
      account: Shaped<Account>
      // Blocks per hook script this session (spec C6), so the failure list's cap loses no count
      blockers: Shaped<Record<string, number>>
      parts: Shaped<Parts>
      loops: Shaped<Loop[]>
      transcript: Shaped<TranscriptReader>
      skip: Shaped<SkipAsk>
      mcp: Shaped<McpServer[]>
      effort: Shaped<EffortPickState>
    }
  }
}
