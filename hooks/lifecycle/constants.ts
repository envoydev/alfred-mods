// The lifecycle folder's named values: the clock's two timers and the start-over's keep window

// The tick: the live agent rows, the running clocks, and the start-over a missed classic.SessionStart leaves to it
export const TICK_MS = 1000

// The poll of the plan files, the settings, the stack's status file and the place
export const FILE_POLL_MS = 30_000

// After a start-over a read that finds no status file keeps the last values this long, as the stack's own
// SessionStart hook may write the new id's file after the read (Phase 5 spec Choice 12)
export const KEEP_WINDOW_MS = 10_000
