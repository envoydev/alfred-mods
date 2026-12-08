// The session folder's named values: the window marks that toast, how much of each list is kept, and the mid-turn read

// The percents of a 5h or weekly window that each toast once, as the window crosses them upward
export const WINDOW_TOAST_MARKS: readonly number[] = [75, 90]

// The readings kept per window for its pace, the turns the timeline keeps, and the prompts kept waiting for a turn
export const PACE_POINTS_KEPT = 20
export const TURNS_KEPT = 50
export const WAITING_PROMPTS_KEPT = 5

// A turn's spend under half a cent shows as none
export const MIN_TURN_SPEND_USD = 0.005

// The characters of an agent's answer its row keeps as its report
export const AGENT_REPORT_MAX = 4000

// How often the tick reads the band's figures at most while a turn runs or an agent is live
export const MID_TURN_READ_MS = 5000
