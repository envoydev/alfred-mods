import { PRESS_FAILED, PRESS_MESSAGE_CELLS } from './constants'
import { oneLine } from './format'

// The toast text for a press or a submit whose work failed: the error's message, or the thrown value as text, on one line
export function pressFailedText(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error)
  return `${PRESS_FAILED} ${oneLine(message, PRESS_MESSAGE_CELLS)}`
}
