// REC's masker: the classes of what a recording hides, compiled once per level and word list, and the one pass over a
// text that replaces each match with its token (spec 'What each class hides').
import { AMOUNTS, EMAILS, KEYS, LEFT_ALONE, PHONES, strictSamples } from './samples'
import { REC_TEXT } from '../band/constants'
import type { Line } from '../core/types'
import type { Compiled, Hit, Klass, RecLevel, RecState } from './types'
import { TOKEN_KINDS, WORDS_MAX, WORD_MAX_CHARS, WORD_MIN_CHARS } from './constants'

const whole = (token: string) => (match: RegExpExecArray): Hit => ({ start: match.index, end: match.index + match[0].length, text: token })

// The tokens REC draws, kept as they are, so a masked string masks to itself
const TOKENS: Klass = { re: new RegExp(String.raw`‹(?:${TOKEN_KINDS.join('|')})(?: \d+)?›`, 'g'), hit: match => whole(match[0])(match) }

// Each letter of a word either case, as one class of the key regex is case-sensitive and another is not
const either = (word: string): string => [...word].map(char => `[${char.toUpperCase()}${char.toLowerCase()}]`).join('')
const NAMES = ['key', 'token', 'secret', 'passwd', 'password', 'pwd'].map(either).join('|')
const VALUE = String.raw`[^\s"'` + '`' + ']{8,}'
// The names whose value hides from 4 characters, and the whole values that are no secret
const SHORT_NAMES = ['secret', 'passwd', 'password', 'pwd'].map(either).join('|')
const NOT_SECRET = ['null', 'true', 'false', 'none'].map(either).join('|')
const SHORT_VALUE = String.raw`(?!(?:${NOT_SECRET})(?![^\s"'` + '`' + String.raw`]))[^\s"'` + '`' + String.raw`]{4,7}(?![^\s"'` + '`' + '])'
const VALUE4 = String.raw`[^\s"'` + '`' + ']{4,}'
const FLAGS = ['password', 'passwd', 'token', 'secret', 'api-key', 'apikey', 'auth-token'].join('|')
const VALUE1 = String.raw`[^\s"'` + '`' + ']{1,}'

// One regex for every key form. A named, flag, header or bearer value hides the value alone, the group that ends the
// match; URL credentials hide the password from its ':' on, a start before the email class's, so a password that
// reads as an email's start stays one key. A name is at most 64 characters, so no part backtracks over more.
const KEY = new RegExp([
  String.raw`(?<![\w-])(?:sk-[\w-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|xox[abposr]-[A-Za-z0-9-]{10,}|(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{10,}|AIza[\w-]{35,}|eyJ[\w-]{4,}\.[\w-]{4,}\.[\w-]{4,})`,
  String.raw`(?<![A-Z0-9])(?:AKIA|ASIA)[A-Z0-9]{16}(?![A-Z0-9])`,
  // A block with no end hides to the end of the text, as its body would show otherwise
  String.raw`-----BEGIN[A-Z ]{0,40}PRIVATE KEY-----(?:[\s\S]*?-----END[A-Z ]{0,40}PRIVATE KEY-----|[\s\S]*)`,
  String.raw`\b[Bb]earer +(?<bearer>${VALUE})`,
  String.raw`(?<![\w.-])(?=[\w.-]{0,64}?(?:${NAMES}))[\w.-]{1,64}["']?[ \t]{0,4}[:=][ \t]{0,4}["']?(?<named>${VALUE})`,
  String.raw`(?<![\w.-])(?=[\w.-]{0,64}?(?:${SHORT_NAMES}))[\w.-]{1,64}["']?[ \t]{0,4}[:=][ \t]{0,4}["']?(?<short>${SHORT_VALUE})`,
  String.raw`(?<![\w-])--(?:${FLAGS})(?:[ \t]{1,4}|=)["']?(?!-)(?<flag>${VALUE4})`,
  // A scheme is one word of letters (Basic, Bearer, Bot, ApiKey, SSWS); its credential hides at any length, and a value
  // with no scheme from 4 characters
  String.raw`(?<![\w-])(?:${either('proxy')}-)?${either('authorization')}["']?[ \t]{0,4}[:=][ \t]{0,4}["']?(?:[A-Za-z][A-Za-z-]{1,30}[ \t]{1,4}(?<auth>${VALUE1})|(?<authBare>${VALUE4}))`,
  // From the ':' alone, so a token as the user still matches as a token; the user may be empty (redis://:pw@host), and
  // the password runs to the last '@' before the host, so one holding '@' hides whole
  String.raw`:(?<=[A-Za-z][A-Za-z0-9+.-]{1,20}:\/\/[^\s:@\/]{0,64}:)(?<url>[^\s\/?#]{1,128})(?=@)`,
].join('|'), 'g')

const keyHit = (match: RegExpExecArray): Hit => {
  const groups = match.groups ?? {}
  const end = match.index + match[0].length
  if (groups['url'] !== undefined) return { start: match.index, end, text: ':‹key›' }
  const value = groups['bearer'] ?? groups['named'] ?? groups['short'] ?? groups['flag'] ?? groups['auth'] ?? groups['authBare']
  return { start: value === undefined ? match.index : end - value.length, end, text: '‹key›' }
}

const EMAIL = /(?<![\w.%+-])[\w.%+-]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}(?![A-Za-z0-9-])/g

// A + and 8 to 15 digits; or 10 or 11 digits in two to four groups, its last of 4. An IPv4 address's last group has at
// most 3 digits, so it never matches.
const PHONE = new RegExp(String.raw`(?<![\w+.-])(?:(?<intl>\+\d(?:[ .()-]{0,2}\d){7,14})|(?<national>(?:\(\d{1,4}\) ?\d{1,4}[ .-]|\d{1,4}[ .-]\d{1,4}[ .-]\d{1,4}[ .-]|\d{1,7}[ .-]\d{1,7}[ .-]|\d{6,7}[ .-])\d{4}))(?!\w|[.-]\d)`, 'g')

const phoneHit = (match: RegExpExecArray): Hit | null => {
  const national = match.groups?.['national']
  if (national !== undefined && ![10, 11].includes(national.replace(/\D/g, '').length)) return null
  return whole('‹phone›')(match)
}

const AMOUNT: Klass = {
  re: /\$\d[\d,]{0,20}(?:\.\d{1,6})?/g,
  hit: match => ({ start: match.index, end: match.index + match[0].length, text: match[0].replace(/\d/g, '•') }),
}

// What a u-flag regex escapes outside a class
const escape = (text: string): string => text.replace(/[\\^$.*+?()[\]{}|\/]/g, '\\$&')
const WORD_EDGE = String.raw`[\p{L}\p{N}_]`

// A home and its other spelling on Windows: Git Bash's HOME /c/Users/jane is C:\Users\jane to Claude Code and Windows
// tools, and a Windows home is /c/Users/jane inside Git Bash
function homeForms(home: string): string[] {
  // Each pattern's two groups are required, so a match holds both
  const bash = /^\/([A-Za-z])(\/.+)$/.exec(home)
  if (bash !== null) return [home, `${bash[1]!}:${bash[2]!}`]
  const drive = /^([A-Za-z]):([\\/].+)$/.exec(home)
  if (drive !== null) return [home, `/${drive[1]!.toLowerCase()}${drive[2]!.replace(/\\/g, '/')}`]
  return [home]
}

function homeClasses(home: string): Klass[] {
  const forms = homeForms(home)
  const isWindows = forms.length > 1 || /^[A-Za-z]:/.test(home) || home.includes('\\')
  const out: Klass[] = []
  let name = ''
  for (const form of forms) {
    const parts = form.split(/[\\/]+/)
    while (parts.length > 0 && parts[parts.length - 1] === '') parts.pop()
    if (parts.filter(part => part !== '').length === 0) continue
    out.push({ re: new RegExp(`${parts.map(escape).join('[\\\\/]')}(?![\\p{L}\\p{N}_.-])`, isWindows ? 'giu' : 'gu'), hit: whole('~') })
    // The empty parts at the end are gone and one that is not empty is left, so a last part is there
    name = parts[parts.length - 1]!
  }
  if (name.length >= 3) out.push({ re: new RegExp(`(?<!${WORD_EDGE})${escape(name)}(?!${WORD_EDGE})`, 'giu'), hit: whole('‹user›') })
  return out
}

export function compile(level: RecLevel, words: string[], home: string | null): Compiled {
  if (level === 'off') return { level, classes: [] }
  const classes: Klass[] = [TOKENS, { re: KEY, hit: keyHit }, { re: EMAIL, hit: whole('‹email›') }, { re: PHONE, hit: phoneHit }]
  // The longest word first, so the longest at a start wins
  const sorted = [...words].sort((left, right) => right.length - left.length).map(escape)
  if (sorted.length > 0) classes.push({ re: new RegExp(sorted.join('|'), 'giu'), hit: whole('‹private›') })
  if (level === 'strict') {
    if (home !== null) classes.push(...homeClasses(home))
    classes.push(AMOUNT)
  }
  return { level, classes }
}

// One pass: every class finds its matches in the original text, the overlaps go to the earliest start and then the
// longest, and no match is scanned again.
export function maskText(compiled: Compiled, text: string): string {
  const hits = maskHits(compiled, text)
  if (hits.length === 0) return text
  let out = ''
  let at = 0
  for (const hit of hits) {
    out += text.slice(at, hit.start) + hit.text
    at = hit.end
  }
  return out + text.slice(at)
}

// The matches the one pass keeps, in order and apart: by start, the longest first where two start together
export function maskHits(compiled: Compiled, text: string): Hit[] {
  if (compiled.classes.length === 0 || text === '') return []
  const hits: Hit[] = []
  for (const matcher of compiled.classes) {
    matcher.re.lastIndex = 0
    for (let found = matcher.re.exec(text); found !== null; found = matcher.re.exec(text)) {
      const hit = matcher.hit(found)
      if (hit !== null) hits.push(hit)
      // A refused match, or an empty one, lets the next start one character on
      if (hit === null || found[0] === '') matcher.re.lastIndex = found.index + 1
    }
  }
  hits.sort((left, right) => left.start - right.start || (right.end - right.start) - (left.end - left.start))
  const kept: Hit[] = []
  let at = 0
  for (const hit of hits) {
    if (hit.start < at) continue
    kept.push(hit)
    at = hit.end
  }
  return kept
}

export const LEVELS: RecLevel[] = ['off', 'on', 'strict']

// The stored words, anything else read as none
export function parseWords(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

const countText = (wordCount: number): string => `${wordCount} private ${wordCount === 1 ? 'word' : 'words'}`

// '● REC on · hiding keys · emails · phones · 3 private words', strict adding what it hides; off is 'REC off'
export function recStatus(level: RecLevel, count: number): string {
  if (level === 'off') return 'REC off'
  const parts = ['keys', 'emails', 'phones', ...(count > 0 ? [countText(count)] : [])]
  if (level === 'strict') parts.push('account', 'home paths', '$ amounts')
  return `${REC_TEXT} ${level} · hiding ${parts.join(' · ')}`
}

const REC_USAGE = 'Usage: /rec [on|strict|off|test|words [close]]'

// The model's note for a level, which rides the person's next prompt (spec 'The model's note')
const NOTE_ON = 'Screen recording is on (alfred-mods REC). Until told it is off, do not write secret values, API keys, tokens, passwords, email addresses or phone numbers in replies; refer to them by name, such as "the token in .env". Work on the task as usual.'
const NOTE_STRICT = 'Also leave out account names, home folder paths and dollar amounts.'
const NOTE_OFF = 'Screen recording is off (alfred-mods REC); the earlier limit on secret values no longer applies.'

export function recNote(level: RecLevel): string {
  return level === 'off' ? NOTE_OFF : level === 'strict' ? `${NOTE_ON} ${NOTE_STRICT}` : NOTE_ON
}

// The /rec help text: the usage and what REC cannot hide (spec 'What REC cannot hide')
export const REC_HELP = [
  REC_USAGE,
  'The level is the "rec" field of "alfred-mods" in a settings file: "off", "on" or "strict". /rec on, strict and off set it in ~/.claude/settings.json, /rec test checks it, /rec words opens the private-words pane and /rec words close closes it.',
  'REC cannot hide:',
  "- what you type in the prompt box",
  '- a prompt the mod fills into the prompt box',
  "- Claude Code's own screens and dialogs: the permission dialog, /context, /usage, /config, the status line and the welcome header",
  "- other plugins' bands and panes",
  '- the option labels of a question Claude asks: Claude Code draws them as asked',
  "- a private key's middle lines in a diff that does not show its BEGIN line",
  '- other open sessions, for up to 30 seconds after a change: run /rec in each one on screen',
  '- rows drawn before REC went on: turn it on before recording, then clear the terminal or start a new session',
  '- files on disk and the transcript: HANDOFF.md gets only its key, email and phone masking',
  '- anything the model reads',
].join('\n')

// A word added in the pane: trimmed, of WORD_MIN_CHARS to WORD_MAX_CHARS characters, WORDS_MAX words at most, none
// twice ignoring case
export function addWord(words: string[], raw: string): { words: string[] } | { reason: string } {
  const word = raw.trim()
  if (word.length < WORD_MIN_CHARS || word.length > WORD_MAX_CHARS) return { reason: `A word needs ${WORD_MIN_CHARS} to ${WORD_MAX_CHARS} characters.` }
  if (words.some(listed => listed.toLowerCase() === word.toLowerCase())) return { reason: 'That word is already in the list.' }
  if (words.length >= WORDS_MAX) return { reason: `The list holds ${WORDS_MAX} words at most.` }
  return { words: [...words, word] }
}

// The rec pane's lines above its field: with REC off the words, each with its remove button; with REC on the count
export function recPaneLines(level: RecLevel, words: string[]): Line[] {
  if (level !== 'off') return [[{ text: 'Private words', bold: true }], [{ text: `${countText(words.length)} · turn REC off to see or remove them` }]]
  const out: Line[] = [[{ text: 'Private words', bold: true }, { text: `  ${words.length} of ${WORDS_MAX}`, tone: 'dim' }]]
  if (words.length === 0) out.push([{ text: 'No private words yet.', tone: 'dim' }])
  words.forEach((listed, i) => out.push([{ text: `${listed}  ` }, { button: { key: `remove-${i}`, label: 'remove' } }]))
  out.push([{ text: 'The field shows what you type: add words before recording starts.', tone: 'dim' }])
  return out
}

const row = (ok: boolean, label: string, hidden: number, total: number, tail: string): string =>
  `${ok ? '✓' : '✗'} ${label.padEnd(14)} ${`${hidden}/${total}`.padStart(5)} ${tail}`

// /rec test: the masker over the fake samples, one set per class, and the person's words, at the level that applies.
// A failed sample prints its class and the fake sample; a failed private word, its position only.
export function recTest(level: RecLevel, words: string[], home: string | null): string {
  const compiled = compile(level, words, home)
  const out = [`/rec test · level ${level}`]
  const failed: string[] = []
  const check = (label: string, samples: { text: string; masked: string }[]): void => {
    const bad = samples.filter(sample => maskText(compiled, sample.text) !== sample.masked)
    out.push(row(bad.length === 0, label, samples.length - bad.length, samples.length, 'hidden'))
    for (const sample of bad) failed.push(`  ✗ ${label}: ${sample.text}`)
  }
  check('keys', KEYS)
  check('emails', EMAILS)
  check('phones', PHONES)
  if (words.length > 0) {
    const bad = words.flatMap((listed, i) => (maskText(compiled, listed) === listed ? [i + 1] : []))
    out.push(row(bad.length === 0, 'private words', words.length - bad.length, words.length, 'hidden (not shown)'))
    for (const i of bad) failed.push(`  ✗ private word ${i} shown`)
  }
  const alone = LEFT_ALONE.filter(sample => level !== 'strict' || !sample.startsWith('$'))
  const moved = alone.filter(sample => maskText(compiled, sample) !== sample)
  out.push(row(moved.length === 0, 'left alone', alone.length - moved.length, alone.length, 'shown (SHA, time, date, version, token count, port, path, URL, UUID, digits, IP, key near misses, $ off strict)'))
  for (const sample of moved) failed.push(`  ✗ left alone: ${sample}`)
  const strict = compile('strict', words, home)
  const part = (label: string, samples: { text: string; masked: string }[]): string => {
    const ok = samples.filter(sample => maskText(strict, sample.text) === sample.masked).length
    return `${ok === samples.length ? '✓' : '✗'} ${label} ${ok}/${samples.length}`
  }
  const homeSamples = home === null ? [] : strictSamples(home)
  const homes = homeSamples.filter(sample => sample.masked !== 'by ‹user› today')
  const account = homeSamples.filter(sample => sample.masked === 'by ‹user› today')
  out.push(`strict: ${[
    home === null ? 'home path skipped (no home folder)' : part('home path', homes),
    home === null ? 'account skipped' : account.length === 0 ? 'account skipped (name under 3 characters)' : part('account', account),
    part('$ amounts', AMOUNTS),
  ].join(' · ')}`)
  return [...out, ...failed].join('\n')
}

export const recSummary = (rec: RecState): { level: RecState['level']; words: number } => ({ level: rec.level, words: rec.wordCount })
