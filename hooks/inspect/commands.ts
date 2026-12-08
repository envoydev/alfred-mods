// The /inspect command's words: why a copy failed, and the numbering of failures and reports
import { COPY_WHY, COPY_WHY_UNKNOWN } from './constants'
import { oneLine, printable } from '../core/format'

// Why a copy failed, in words; a reason a later build adds reads as no reason, never undefined
export const copyWhy = (reason: string): string => COPY_WHY.get(reason) ?? COPY_WHY_UNKNOWN

// '2' as 2; left out, 1; anything else, 0, which no item has
export const ordinalOf = (word: string | undefined): number => (word === undefined ? 1 : /^\d+$/.test(word) ? Number(word) : 0)

export const outOfRange = (what: string, word: string | undefined, count: number, first: string): string =>
  `No ${what} ${oneLine(printable(word ?? ''), 20)}: there ${count === 1 ? 'is 1' : `are ${count}`}, 1 the ${first}.`
