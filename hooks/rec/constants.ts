// REC's named values: where the private words are stored, their bounds, and the kinds of token a masked text shows

// The private words in the plugin's store
export const WORDS_KEY = 'rec:words'

// A private word has WORD_MIN_CHARS to WORD_MAX_CHARS characters, and the list holds WORDS_MAX words at most
export const WORD_MIN_CHARS = 3
export const WORD_MAX_CHARS = 64
export const WORDS_MAX = 100

// The kinds of token REC draws in place of what it hides, as `‹key›` or `‹email 2›`
export const TOKEN_KINDS: readonly string[] = ['key', 'email', 'phone', 'private', 'user']
