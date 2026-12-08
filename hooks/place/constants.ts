// The place folder's named values: how far up `.git` is looked for, and the bounds of a change count

// The most folders the search for `.git` climbs from the working folder
export const GIT_SEARCH_DEPTH = 40

// Each git process of a change count is stopped after this long
export const GIT_TIMEOUT_MS = 2000

// The untracked files whose lines a count adds: the first this many that git lists, each of this size or less
export const UNTRACKED_FILES_MAX = 200
export const UNTRACKED_FILE_MAX_BYTES = 1024 * 1024
