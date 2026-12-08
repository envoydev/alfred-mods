// The rec folder's $.state atoms, made, read and updated here alone: `claude plugin validate` refuses an atom or a
// ref handed to another module. Change a shape tag when that value's fields change: it declines what an earlier version
// stored, which outlives a reload.
import { atom, read, update } from 'claude-code'
import type { EngineInterface } from 'claude-code'
import type { RecLevel, RecNoteTaken, RecState } from './types'
import { mask, maskSpans, recLevel, setRec } from './mask'
import { isConfigDirSet, recInForce, writeUserField } from '../settings/effects'
import { LEVELS, addWord, parseWords, recNote, recHelp, recPaneLines, recStatus, recTest } from './rec'
import type { MatchedInput, MatchedNext } from '../core/types'
import { printable } from '../core/format'
import { maskDialog } from './sites'
import { drawWithInput } from '../core/draw'
import { closePane, isNoColor, settlePress, settlePresses } from '../core/effects'
import { sourceFileName, sourceLabel } from '../settings/settings'
import { readConfigLocation } from '../account/effects'
import { WORDS_KEY } from './constants'

const INITIAL_REC: RecState = { level: 'off', wordCount: 0, note: null }
const recAtom = atom({ plugin: 'alfred-mods', key: 'rec' } as const, INITIAL_REC, { shape: 'rec-2' })
export function readRec($: EngineInterface) {
  return read($, recAtom)
}
function updateRec($: EngineInterface, change: (value: RecState) => RecState) {
  return update($, recAtom, change)
}
export function resetRec($: EngineInterface) {
  return update($, recAtom, () => INITIAL_REC)
}

// The REC level the model was last told of, in module memory: the person's next prompt carries the note while the
// level differs (Decision 11)
const noteMemory = { told: 'off' as RecLevel }

// The level the settings apply last told of, in module memory: null until a run's first apply
const levelMemory = { noted: null as RecLevel | null }

// The level the settings apply brings in, recorded; whether it differs from the one noted before. A run's first apply
// (isStart) tells nothing, nor does one with no level noted yet. Only that apply calls it, so a change is told once,
// whatever read saw it first.
export function noteRecLevel(level: RecLevel, isStart: boolean): boolean {
  const before = levelMemory.noted
  levelMemory.noted = level
  return !isStart && before !== null && before !== level
}

// REC's private words and the home folder, in module memory. The words are also stored under WORDS_KEY in the plugin's
// store, never in $.state or a log; the home folder is kept nowhere else. `compiled` names the level, words and home
// mask.ts holds, which a reload starts over at off
const wordsMemory = { words: [] as string[], home: null as string | null, compiled: JSON.stringify(['off', [], null]) }

// A compaction can drop REC's note from the history, so the next prompt carries it again
export function retellRecNote(): void {
  if (recLevel() !== 'off') noteMemory.told = 'off'
}

// The level in force and the stored words into the masker and the rec atom: a word set in one session reaches every
// session within 30 seconds
export async function applyRec($: EngineInterface, note: string | null = null): Promise<void> {
  const level = recInForce()?.level ?? 'off'
  // A refused read keeps the words REC had, so the fields after REC still settle (the review's #4)
  const words = await $.store.get(WORDS_KEY).then(parseWords, () => wordsMemory.words)
  wordsMemory.words = words
  // Recompiled and every site redrawn only on a change: a word swapped for another keeps the atom's count, and rows a
  // reload drew before this read were drawn at off
  const compiled = JSON.stringify([level, words, wordsMemory.home])
  if (compiled !== wordsMemory.compiled) {
    wordsMemory.compiled = compiled
    setRec(level, words, wordsMemory.home)
    $.ui.invalidate('ui.render')
  }
  await updateRec($, current => (current.level === level && current.wordCount === words.length && current.note === note
    ? current
    : { level, wordCount: words.length, note }))
}

// Whether a site masks: mask.ts's level, which a /clear, a resume or a fork leaves as it was while the atom is reset;
// the atom is read so the site redraws when REC changes
export async function isRecOn($: EngineInterface): Promise<boolean> {
  await readRec($)
  return recLevel() !== 'off'
}

// An add or a remove reads the stored words again, applies its one change and writes, so no stale copy is written back
async function addRecWord($: EngineInterface, raw: string, afterWord: () => Promise<void>): Promise<void> {
  const added = addWord(parseWords(await $.store.get(WORDS_KEY)), raw)
  if ('reason' in added) return applyRec($, added.reason)
  await $.store.set(WORDS_KEY, added.words)
  await applyRec($)
  await afterWord()
}

async function removeRecWord($: EngineInterface, word: string, afterWord: () => Promise<void>): Promise<void> {
  const words = parseWords(await $.store.get(WORDS_KEY))
  await $.store.set(WORDS_KEY, words.filter(listed => listed.toLowerCase() !== word.toLowerCase()))
  await applyRec($)
  await afterWord()
}

// A message row's text under REC: masked and printable, or null while REC is off or masking changes nothing
async function maskedRowText($: EngineInterface, text: string): Promise<string | null> {
  if (!(await isRecOn($))) return null
  const masked = mask(text)
  return masked === text ? null : printable(masked)
}

export async function maskUserMessage($: EngineInterface, e: MatchedInput<'ui.render', { component: 'UserMessage' }>, next: MatchedNext<'ui.render', { component: 'UserMessage' }>) {
  const text = await maskedRowText($, e.props.text)
  return text === null ? next(e) : next({ ...e, props: { ...e.props, text } })
}

export async function maskAssistantMessage($: EngineInterface, e: MatchedInput<'ui.render', { component: 'AssistantMessage' }>, next: MatchedNext<'ui.render', { component: 'AssistantMessage' }>) {
  const text = await maskedRowText($, e.props.text)
  return text === null ? next(e) : next({ ...e, props: { ...e.props, text } })
}

export async function maskCommandOutput($: EngineInterface, e: MatchedInput<'ui.render', { component: 'CommandOutput' }>, next: MatchedNext<'ui.render', { component: 'CommandOutput' }>) {
  const text = await maskedRowText($, e.props.text)
  return text === null ? next(e) : next({ ...e, props: { ...e.props, text } })
}

export async function maskQuestions($: EngineInterface, e: MatchedInput<'ui.render', { component: 'AskUserQuestion' }>, next: MatchedNext<'ui.render', { component: 'AskUserQuestion' }>) {
  if (!(await isRecOn($))) return next(e)
  const questions = maskDialog(e.props.questions, maskSpans)
  return questions === e.props.questions ? next(e) : next({ ...e, props: { ...e.props, questions } })
}

// `afterWord` runs once a word change has settled, so what shows the words outside the pane follows at once
export async function drawRecPane($: EngineInterface, e: MatchedInput<'ui.render', { component: 'Pane', requestId: 'rec' }>, afterWord: () => Promise<void>) {
  const rec = await readRec($)
  const words = wordsMemory.words
  const press: Record<string, () => unknown> = {}
  if (rec.level === 'off') words.forEach((listed, i) => { press[`remove-${i}`] = () => removeRecWord($, listed, afterWord) })
  const note = rec.note === null ? [] : [[{ text: rec.note, tone: 'warn' as const }]]
  const input = { key: 'word', label: 'Add a word', submitLabel: 'Add', onSubmit: (value: string) => { void settlePress($, () => addRecWord($, value, afterWord))() } }
  return drawWithInput($.ui.resolve(e), e, recPaneLines(rec.level, words), input, note, { noColor: await isNoColor($), press: settlePresses($, press), columns: e.props.bodyColumns })
}

// `refresh` reads the settings and applies them, so a level the command shows is the level in force
export async function runRecCommand($: EngineInterface, e: MatchedInput<'command.run', { command: 'rec' }>, refresh: () => Promise<void>) {
  const word = e.args.trim().toLowerCase()
  const target = LEVELS.find(level => level === word)
  if (target !== undefined) return { text: mask(await writeUserField($, 'rec', target)) }
  if (/^words\s+close$/.test(word)) return { text: await closePane($, 'rec', 'REC words pane') }
  if (word === 'words') {
    const opened = await $.ui.open({ id: 'rec', title: 'REC words', focus: true, closeOnEscape: true })
    return { text: opened.isPlaced ? 'Opened the REC words pane.' : `The REC words pane is open but not drawn: ${opened.reason}.` }
  }
  await refresh()
  const level = recInForce()?.level ?? 'off'
  if (word === 'test') return { text: mask(recTest(level === 'off' ? 'on' : level, wordsMemory.words, wordsMemory.home)) }
  const from = sourceLabel(recInForce()?.from ?? 'default', '/rec', isConfigDirSet())
  return { text: mask(`${recStatus(level, wordsMemory.words.length)} - from ${from}\n${recHelp(sourceFileName('user', isConfigDirSet()))}`) }
}

// How many private words REC holds
export function recWordCount(): number {
  return wordsMemory.words.length
}

// REC's note goes with the next prompt again
export function forgetRecNote(): void {
  noteMemory.told = 'off'
}

// The note the next prompt carries, once per level: null when this level was told
export function takeRecNote(): RecNoteTaken | null {
  const level = recLevel()
  const before = noteMemory.told
  const text = level === before ? null : recNote(level)
  noteMemory.told = level
  return text === null ? null : { text, before, level }
}

// A prompt that carried the note was dropped, so the model never read it: the level is untold again, unless a later
// change of level has told it since
export function giveBackRecNote(taken: RecNoteTaken): void {
  if (noteMemory.told === taken.level) noteMemory.told = taken.before
}

// The home folder REC's samples name as ~: Claude Code's own, as the account folder finds it
export async function readRecHome($: EngineInterface): Promise<void> {
  const { home } = await readConfigLocation($)
  wordsMemory.home = home === '' ? null : home
}
