export const ORDER: readonly string[] = [
    'core', 'account', 'kit', 'session', 'agents', 'context', 'effort', 'settings', 'rec', 'cache', 'planfiles',
    'stack', 'view', 'plan', 'place', 'tools', 'handoff', 'compaction', 'status', 'plugins', 'prompt', 'transcript',
    'skip', 'snapshot', 'mcp', 'inspect', 'statusline', 'band', 'apply', 'calls', 'lifecycle', 'update', 'setup', 'turn',
];

export interface KnownImport
{
    readonly from: string;
    readonly to: string;
    readonly task: number;
}

export const KNOWN: readonly KnownImport[] = [];

export interface ValueImport
{
    readonly file: string;
    readonly line: number;
    readonly from: string;
    readonly to: string;
}

const STATEMENT = /\b(?:import|export)\s+(type\s+)?((?:(?!\b(?:import|export)\b)[\w\s,{}*$])*?)\s*from\s*(['"])([^'"\n]+)\3/g;
const BARE_IMPORT = /\bimport\s*(['"])([^'"\n]+)\1/g;
const EFFECTS_OF_FOLDER = /^\.\.\/([^/]+)\/effects$/;
const EFFECTS_THROUGH_HOOKS = /^\.\.\/\.\.\/hooks\/([^/]+)\/effects$/;
const OWN_EFFECTS = './effects';
const ANY_EFFECTS = /(?:^|\/)effects$/;
const FILE_FOLDER = /(?:^|\/)hooks\/([^/]+)\/[^/]+$/;
const TYPE_NAME = /^type\s+\S/;

interface Statement
{
    readonly line: number;
    readonly isValue: boolean;
    readonly specifier: string;
}

function isValueClause(clause: string): boolean
{
    const open = clause.indexOf('{');
    if (open === -1) return true;
    const close = clause.indexOf('}', open);
    if (clause.slice(0, open).replace(/[\s,]/g, '') !== '') return true;
    const names = clause.slice(open + 1, close === -1 ? undefined : close).split(',').map((name) => name.trim()).filter(Boolean);
    return names.length === 0 || names.some((name) => !TYPE_NAME.test(name));
}

function blankComments(source: string): string
{
    let result = '';
    let quote = '';
    let index = 0;
    while (index < source.length)
    {
        const char = source.charAt(index);
        const next = source.charAt(index + 1);
        if (quote !== '')
        {
            const ends = char === quote || (char === '\n' && quote !== '`');
            if (char === '\\' && next !== '\n')
            {
                result += char + next;
                index += 2;
                continue;
            }
            if (ends) quote = '';
            result += char;
            index += 1;
        }
        else if (char === '/' && next === '/')
        {
            const end = source.indexOf('\n', index);
            const stop = end === -1 ? source.length : end;
            result += ' '.repeat(stop - index);
            index = stop;
        }
        else if (char === '/' && next === '*')
        {
            const end = source.indexOf('*/', index + 2);
            const stop = end === -1 ? source.length : end + 2;
            result += source.slice(index, stop).replace(/[^\n]/g, ' ');
            index = stop;
        }
        else
        {
            if (char === '"' || char === "'" || char === '`') quote = char;
            result += char;
            index += 1;
        }
    }
    return result;
}

function statements(rawSource: string): Statement[]
{
    const source = blankComments(rawSource);
    const found: (Statement & { readonly offset: number })[] = [];
    const lineAt = (offset: number): number => source.slice(0, offset).split('\n').length;
    for (const match of source.matchAll(STATEMENT))
    {
        found.push({ offset: match.index, line: lineAt(match.index), isValue: match[1] === undefined && isValueClause(match[2] ?? ''), specifier: match[4] ?? '' });
    }
    for (const match of source.matchAll(BARE_IMPORT))
    {
        found.push({ offset: match.index, line: lineAt(match.index), isValue: true, specifier: match[2] ?? '' });
    }
    return found.sort((left, right) => left.offset - right.offset);
}

function placeEffects(specifier: string, fromFolder: string): string | undefined
{
    if (specifier === OWN_EFFECTS) return fromFolder;
    return EFFECTS_OF_FOLDER.exec(specifier)?.[1] ?? EFFECTS_THROUGH_HOOKS.exec(specifier)?.[1];
}

export function effectsImports(file: string, source: string): ValueImport[]
{
    const from = FILE_FOLDER.exec(file)?.[1];
    if (from === undefined) return [];
    const imports: ValueImport[] = [];
    for (const statement of statements(source))
    {
        if (!statement.isValue || !ANY_EFFECTS.test(statement.specifier)) continue;
        imports.push({ file, line: statement.line, from, to: placeEffects(statement.specifier, from) ?? statement.specifier });
    }
    return imports;
}

export function orderFindings(imports: readonly ValueImport[], order: readonly string[], known: readonly KnownImport[]): string[]
{
    const findings: string[] = [];
    for (const entry of imports)
    {
        const fromIndex = order.indexOf(entry.from);
        const toIndex = order.indexOf(entry.to);
        const where = `${entry.file}:${entry.line}: ${entry.from} imports ${entry.to}`;
        if (fromIndex === -1 || toIndex === -1)
        {
            findings.push(`${where}, a folder the order does not name (${fromIndex === -1 ? entry.from : entry.to})`);
        }
        else if (toIndex >= fromIndex && !known.some((pair) => pair.from === entry.from && pair.to === entry.to))
        {
            findings.push(`${where}, later in the order`);
        }
    }
    for (const pair of known)
    {
        if (!imports.some((entry) => entry.from === pair.from && entry.to === pair.to))
        {
            findings.push(`stale known entry: ${pair.from} -> ${pair.to} (task ${pair.task}) matches no import`);
        }
    }
    return findings;
}

export function logicFindings(file: string, source: string): string[]
{
    if (file.endsWith('/effects.ts') || file.endsWith('/effects.tsx')) return [];
    return statements(source)
        .filter((statement) => ANY_EFFECTS.test(statement.specifier))
        .map((statement) => `${file}:${statement.line}: a logic file imports an effects file (${statement.specifier})`);
}
