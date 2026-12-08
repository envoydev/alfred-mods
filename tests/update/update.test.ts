import { expect, test } from 'claude-code/testing'

import { parsePlan } from '../../hooks/plan/plan'
import {
  changedLine, closeReport, copiedLine, copyFailureLine, coversRoot, earlierChoicesLine, folderRelation, gitignoreAppend, gitignoreLine, isLivePlan,
  isSeparateCopy, isUtf8Text, keptBothLine, leftInPlaceLine, liveReason, movedLine, moveQueue, notMovedLine, notUtf8Line, oldInstallKeys, oldInstallLine,
  leftLine, sameFolderLine, oldStackLine, statusByHandLine, statusHeldLines, statusLines, statusPlan, statusRemovedLine, statusResultLines, turnedOffLine, unknownFolderLine,
  unreadablePlanLine, unreadPlanLine,
} from '../../hooks/update/update'
import { MORE_LINE } from '../../hooks/update/constants'
import { planText } from '../plans'

const HOUR = 3_600_000
const NOW = 1_800_000_000_000
const PENDING = parsePlan(planText({ S1: 'done', S2: 'pending' }))
const FINISHED = parsePlan(planText({ S1: 'done', S2: 'done', S3: 'done', S4: 'done', S5: 'done' }))

test('isLivePlan: a plan that does not parse is live', () => {
  expect(isLivePlan(null, NOW - 100 * HOUR, NOW)).toBe(true)
})

test('isLivePlan: a pending step 1 h old is live, 25 h old is not', () => {
  expect(PENDING).not.toBeNull()
  expect(isLivePlan(PENDING, NOW - HOUR, NOW)).toBe(true)
  expect(isLivePlan(PENDING, NOW - 25 * HOUR, NOW)).toBe(false)
})

test('isLivePlan: a plan with every step done is not live', () => {
  expect(FINISHED).not.toBeNull()
  expect(isLivePlan(FINISHED, NOW - HOUR, NOW)).toBe(false)
})

test('liveReason: a plan that does not parse waits for its writer inside the window and is unreadable past it', () => {
  expect(liveReason(null, NOW - HOUR, NOW)).toBe('writing')
  expect(liveReason(null, NOW - 25 * HOUR, NOW)).toBe('unreadable')
  expect(liveReason(PENDING, NOW - HOUR, NOW)).toBe('writing')
  expect(liveReason(PENDING, NOW - 25 * HOUR, NOW)).toBeNull()
  expect(liveReason(FINISHED, NOW - HOUR, NOW)).toBeNull()
})

test('folderRelation is distinct only where both real paths are known and differ', () => {
  expect(folderRelation('/a/plans', '/b/plans')).toBe('distinct')
  expect(folderRelation('/b/plans', '/b/plans')).toBe('same')
  expect(folderRelation(undefined, '/b/plans')).toBe('unknown')
  expect(folderRelation('/a/plans', undefined)).toBe('unknown')
})

test('real paths compare without case and with either slash: a case alias is the same folder', () => {
  expect(folderRelation('/p/.Alfred-Mods/plans', '/p/.alfred-mods/plans')).toBe('same')
  expect(folderRelation('C:\\proj\\plans', 'c:/proj/plans')).toBe('same')
  expect(isSeparateCopy('/p/.Alfred-Mods/plans/a.json', '/p/.alfred-mods/plans/a.json', 10, 10)).toBe(false)
})

test('isSeparateCopy needs two known, different real paths and the listed size', () => {
  expect(isSeparateCopy('/a/p.json', '/b/p.json', 10, 10)).toBe(true)
  expect(isSeparateCopy('/a/p.json', '/a/p.json', 10, 10)).toBe(false)
  expect(isSeparateCopy(undefined, '/b/p.json', 10, 10)).toBe(false)
  expect(isSeparateCopy('/a/p.json', undefined, 10, 10)).toBe(false)
  expect(isSeparateCopy('/a/p.json', '/b/p.json', 11, 10)).toBe(false)
})

test('coversRoot reads a line trimmed, with one leading and one trailing slash dropped', () => {
  expect(coversRoot('.alfred/\n', '.alfred/alfred-mods')).toBe(true)
  expect(coversRoot('node_modules\n/.alfred-mods\n', '.alfred-mods')).toBe(true)
  expect(coversRoot('.alfred-mods/', '.alfred-mods')).toBe(true)
  expect(coversRoot('  /.alfred/  \r\n', '.alfred/alfred-mods')).toBe(true)
  expect(coversRoot('.alfred/alfred-mods', '.alfred/alfred-mods')).toBe(true)
})

test('coversRoot refuses a comment, a longer name and a child of the root', () => {
  expect(coversRoot('# .alfred-mods\n', '.alfred-mods')).toBe(false)
  expect(coversRoot('.alfredx\n', '.alfred/alfred-mods')).toBe(false)
  expect(coversRoot('.alfred/alfred-mods/plans\n', '.alfred/alfred-mods')).toBe(false)
  expect(coversRoot('', '.alfred-mods')).toBe(false)
})

test('gitignoreAppend adds the root with a newline first only where the text lacks one', () => {
  expect(gitignoreAppend('node_modules\n', '.alfred-mods')).toBe('node_modules\n.alfred-mods/\n')
  expect(gitignoreAppend('node_modules', '.alfred-mods')).toBe('node_modules\n.alfred-mods/\n')
  expect(gitignoreAppend('', '.alfred/alfred-mods')).toBe('.alfred/alfred-mods/\n')
})

test('gitignoreAppend adds the root with the file\'s own line ending', () => {
  expect(gitignoreAppend('node_modules\r\n', '.alfred-mods')).toBe('node_modules\r\n.alfred-mods/\r\n')
  expect(gitignoreAppend('a\r\nb', '.alfred-mods')).toBe('a\r\nb\r\n.alfred-mods/\r\n')
  expect(gitignoreAppend('a\nb\n', '.alfred-mods')).toBe('a\nb\n.alfred-mods/\n')
})

test('isUtf8Text holds only when the text\'s UTF-8 length is the file\'s size', () => {
  expect(isUtf8Text('abc', 3)).toBe(true)
  expect(isUtf8Text('\u00e9', 2)).toBe(true)
  expect(isUtf8Text('\ufffd', 1)).toBe(false)
  expect(isUtf8Text('abc', 4)).toBe(false)
})

test('oldInstallKeys names the session-inspector keys set to true', () => {
  const enabled = { 'session-inspector@envoydev': true, 'session-inspector@other': false, 'alfred-mods@envoydev': true, 'session-inspector@x': 'yes' }
  expect(oldInstallKeys(enabled)).toEqual(['session-inspector@envoydev'])
  expect(oldInstallKeys(undefined)).toEqual([])
  expect(oldInstallKeys([true])).toEqual([])
})

test('moveQueue queues the newest file of a name once, oldest first, the earlier folder on a tie, and sets aside a name the chosen root holds', () => {
  const file = (name: string, folder: string, mtimeMs: number) => ({ name, root: folder, path: `${folder}/${name}.json`, mtimeMs, diskMtimeMs: mtimeMs, size: 1, kind: 'plans' })
  const { queue, clashed } = moveQueue(
    new Set(['held']),
    [[file('a', 'one', 5), file('held', 'one', 5), file('tie', 'one', 7)], [file('a', 'two', 9), file('held', 'two', 1), file('tie', 'two', 7)]],
  )
  expect(queue.map(entry => entry.path)).toEqual(['one/tie.json', 'two/a.json'])
  expect(clashed.map(entry => entry.path)).toEqual(['one/held.json'])
})

test('leftLine gives the line for each reason a plan stays', () => {
  expect(leftLine('writing', 'p')).toBe(leftInPlaceLine('p'))
  expect(leftLine('unreadable', 'p')).toBe(unreadablePlanLine('p'))
  expect(leftLine('unread', 'p')).toBe(unreadPlanLine('p'))
})

test('the report lines read as the spec gives them', () => {
  expect(movedLine(3, '.alfred-mods')).toBe('moved 3 plan and scores files to .alfred-mods/')
  expect(movedLine(1, '.alfred-mods')).toBe('moved 1 plan or scores file to .alfred-mods/')
  expect(copiedLine(1, '.alfred-mods', ['.claude/session-inspector/plans'])).toBe(
    'copied 1 file to .alfred-mods/ - remove the old copy in .claude/session-inspector/plans/ by hand')
  expect(statusByHandLine(1)).toBe('1 status file from Alfred Code 3.12.1 or older in .claude/session-inspector/status/ - delete it by hand')
  expect(statusRemovedLine(1)).toBe('removed 1 status file from Alfred Code 3.12.1 or older')
  expect(copiedLine(2, '.alfred-mods', ['.claude/session-inspector/plans', '.claude/session-inspector/scores'])).toBe(
    'copied 2 files to .alfred-mods/ - remove the old copies in .claude/session-inspector/plans/, .claude/session-inspector/scores/ by hand',
  )
  expect(notMovedLine('p', '.alfred-mods', 'plans')).toBe('not moved: p - its copy did not read back equal; check .alfred-mods/plans/')
  expect(leftInPlaceLine('p')).toBe('left in place: p - its writer still uses it; run /alfred-mods:update after it finishes')
  expect(notUtf8Line('p')).toBe('not moved: p - not UTF-8 text')
  expect(copyFailureLine('unchecked', 'p', '.alfred-mods', 'plans')).toBe('not moved: p - could not check the destination')
  expect(copyFailureLine('unstatted', 'p', '.alfred-mods', 'plans')).toBe('not moved: p - could not check the copy')
  expect(copyFailureLine('differs', 'p', '.alfred-mods', 'plans')).toBe(notMovedLine('p', '.alfred-mods', 'plans'))
  expect(unreadablePlanLine('p')).toBe('left in place: p - it does not read as a plan; fix or remove it')
  expect(unreadPlanLine('p')).toBe('left in place: p - could not read it')
  expect(changedLine('p')).toBe('not moved: p - it changed while the update ran; run /alfred-mods:update again')
  expect(sameFolderLine('.claude/session-inspector/plans', '.alfred-mods/plans')).toBe(
    'not moved: .claude/session-inspector/plans/ is the same folder as .alfred-mods/plans/',
  )
  expect(unknownFolderLine('.claude/session-inspector/plans', '.alfred-mods/plans')).toBe(
    'not moved: .claude/session-inspector/plans/ - could not tell if it is the same folder as .alfred-mods/plans/',
  )
  expect(keptBothLine('p')).toBe('kept both: p (the newer one shows)')
  expect(MORE_LINE).toBe('more to move - run /alfred-mods:update again')
  expect(gitignoreLine('.alfred-mods')).toBe('added .alfred-mods/ to .gitignore')
  expect(earlierChoicesLine(['band', 'rec'], '~/.claude/settings.json')).toBe('wrote your earlier choices to ~/.claude/settings.json: band, rec')
  expect(earlierChoicesLine(['band'], '$CLAUDE_CONFIG_DIR/settings.json')).toBe('wrote your earlier choices to $CLAUDE_CONFIG_DIR/settings.json: band')
  expect(oldInstallLine('session-inspector@envoydev')).toBe(
    'an old session-inspector install is still on - claude plugin uninstall session-inspector@envoydev',
  )
  expect(statusByHandLine(4)).toBe('4 status files from Alfred Code 3.12.1 or older in .claude/session-inspector/status/ - delete them by hand')
  expect(statusRemovedLine(4)).toBe('removed 4 status files from Alfred Code 3.12.1 or older')
  expect(turnedOffLine('.claude/settings.json', 'session-inspector@envoydev')).toBe(
    'turned off the old session-inspector install in .claude/settings.json - claude plugin uninstall session-inspector@envoydev removes its files',
  )
  expect(oldStackLine()).toBe('this session\'s Alfred Code still writes .claude/session-inspector/status/ - update Alfred Code to 3.13 or later')
})

const status = (names: readonly (string | [string, number])[], o: { own?: string; hasNewFolder?: boolean; isOwnInNew?: boolean } = {}) => ({
  oldFiles: names.map(entry => (typeof entry === 'string' ? { name: entry, mtimeMs: NOW - 100 * HOUR } : { name: entry[0], mtimeMs: entry[1] })),
  now: NOW, own: 's1.json', hasNewFolder: true, isOwnInNew: false, ...o,
})

test('statusLines: an old stack gets the update line alone, and a new one no line of its own', () => {
  const stack = oldStackLine()
  expect(statusLines(status(['a.json', 's1.json']))).toEqual([stack])
  expect(statusLines(status(['s1.json'], { hasNewFolder: false }))).toEqual([stack])
  expect(statusLines(status(['a.json', 's1.json'], { isOwnInNew: true }))).toEqual([])
  expect(statusLines(status(['a.json'], { hasNewFolder: false }))).toEqual([])
})

test('statusPlan: every old file, only once the new folder exists and this session\'s own file is not the old stack\'s', () => {
  expect(statusPlan(status(['a.json', 's1.json'], { isOwnInNew: true }))).toEqual({ removable: ['a.json', 's1.json'], recent: 0, waiting: 0 })
  expect(statusPlan(status(['a.json']))).toEqual({ removable: ['a.json'], recent: 0, waiting: 0 })
  expect(statusPlan(status(['a.json', 's1.json']))).toEqual({ removable: [], recent: 0, waiting: 0 })
  expect(statusPlan(status(['s1.json'], { hasNewFolder: false }))).toEqual({ removable: [], recent: 0, waiting: 0 })
  expect(statusPlan(status(['a.json'], { hasNewFolder: false }))).toEqual({ removable: [], recent: 0, waiting: 0 })
  expect(statusPlan(status([], { isOwnInNew: true }))).toEqual({ removable: [], recent: 0, waiting: 0 })
})

test('statusPlan: a file changed in the last 24 hours is left, one 24 hours old or older goes', () => {
  const plan = statusPlan(status([['new.json', NOW - HOUR], ['edge.json', NOW - 24 * HOUR], ['almost.json', NOW - 24 * HOUR + 1], ['future.json', NOW + HOUR], 'old.json']))
  expect(plan).toEqual({ removable: ['edge.json', 'old.json'], recent: 3, waiting: 0 })
})

test('statusPlan: past the cap of 100 files a run the rest wait', () => {
  const names = Array.from({ length: 103 }, (_, i) => `a${String(i).padStart(3, '0')}.json`)
  const plan = statusPlan(status(names))
  expect(plan.removable).toEqual(names.slice(0, 100))
  expect(plan).toMatchObject({ recent: 0, waiting: 3 })
})

test('statusHeldLines: the files left for being recent, then the ones that wait for the next run', () => {
  expect(statusHeldLines(2, 0)).toEqual(['2 status files from Alfred Code 3.12.1 or older changed in the last 24 hours - left in place'])
  expect(statusHeldLines(1, 1)).toEqual([
    '1 status file from Alfred Code 3.12.1 or older changed in the last 24 hours - left in place', '1 more old status file - run /alfred-mods:update again',
  ])
  expect(statusHeldLines(0, 5)).toEqual(['5 more old status files - run /alfred-mods:update again'])
  expect(statusHeldLines(0, 0)).toEqual([])
})

test('statusResultLines: what was removed, then what is still there to delete by hand', () => {
  expect(statusResultLines(2, 0)).toEqual([statusRemovedLine(2)])
  expect(statusResultLines(0, 2)).toEqual([statusByHandLine(2)])
  expect(statusResultLines(1, 1)).toEqual([statusRemovedLine(1), statusByHandLine(1)])
  expect(statusResultLines(0, 0)).toEqual([])
})

test('closeReport ends on update done, or nothing to update when no step printed', () => {
  expect(closeReport([])).toEqual(['nothing to update'])
  expect(closeReport(['x'])).toEqual(['x', 'update done'])
})
