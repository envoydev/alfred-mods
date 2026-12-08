// The project and branch read from git's own files, with no git process, and the folder Claude works in (the user,
// 2026-11-11)
import type { Session } from '../session/types'
import { folderKey, withoutTrailingSeparators } from '../core/folders'

// The branch a HEAD file names, or a detached commit's first 7 characters; null for anything else
export function headBranch(text: string): string | null {
  const trimmed = text.trim()
  const ref = /^ref: refs\/heads\/(.+)$/.exec(trimmed)
  if (ref !== null) return ref[1] ?? null
  return /^[0-9a-f]{40}([0-9a-f]{24})?$/.test(trimmed) ? trimmed.slice(0, 7) : null
}

// A worktree's `.git` file names its git folder, absolute or relative to the folder the file sits in
export function gitDirOf(text: string, dir: string): string | null {
  const match = /^gitdir:\s*(.+)$/m.exec(text)
  const to = match?.[1]?.trim()
  if (to === undefined || to === '') return null
  return /^([A-Za-z]:)?[\\/]/.test(to) ? to : `${dir}/${to}`
}

export const baseName = (path: string): string => withoutTrailingSeparators(path).split(/[\\/]/).pop() ?? ''

// The folder Claude works in against the session's project root (the user, 2026-11-11): inside it the path from the
// root, the root itself none, elsewhere '…/<its name>', so no path above the project (a home folder, a user name) is
// kept. A Windows path compares without case.
export function folderOf(cwd: string, root: string): string | null {
  const cwdPath = folderKey(cwd)
  const rootPath = folderKey(root)
  const fold = (path: string): string => (/^[A-Za-z]:/.test(cwdPath) ? path.toLowerCase() : path)
  if (fold(cwdPath) === fold(rootPath)) return null
  if (fold(cwdPath).startsWith(`${fold(rootPath)}/`)) return cwdPath.slice(rootPath.length + 1)
  return `…/${baseName(cwd)}`
}

// The folder above, or null at a root
export function parentOf(path: string): string | null {
  const trimmed = withoutTrailingSeparators(path)
  const cut = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'))
  if (cut < 0 || trimmed === '' || /^[A-Za-z]:$/.test(trimmed)) return null
  return cut === 0 ? '/' : trimmed.slice(0, cut)
}

export const joinPath = (dir: string, name: string): string => (/[\\/]$/.test(dir) ? `${dir}${name}` : `${dir}/${name}`)

// The counts stay until the next count replaces them
export const withPlace = (place: NonNullable<Session['place']>) => (session: Session): Session =>
  session.place?.project === place.project && session.place.folder === place.folder && session.place.branch === place.branch ? session
    : { ...session, place: { ...place, ...(session.place?.changes === undefined ? {} : { changes: session.place.changes }), ...(session.place?.sync === undefined ? {} : { sync: session.place.sync }) } }
