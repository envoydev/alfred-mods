// The named values the folders share

// The model families the mod names and colours, in the order the Agents tab counts them
export const FAMILIES = ['opus', 'sonnet', 'haiku', 'fable'] as const

// A model id's family and its version's two numbers: 'claude-opus-5-5' is opus 5.5
export const MODEL_ID = new RegExp(`(${FAMILIES.join('|')})(?:-(\\d+)(?:-(\\d+))?)?`)

// A hotkey of one digit, which also answers from the empty prompt
export const DIGIT_HOTKEY = /^\d$/

// What marks an effort level as worked out here, not yet carried by a request
export const EFFORT_GUESS_MARK = '≈'

// A button press that failed: its toast opens with these words, then the failure's first line cut to this many cells
export const PRESS_FAILED = 'A button failed:'
export const PRESS_MESSAGE_CELLS = 120
