export const ORDER: readonly string[] = [
    'core', 'account', 'kit', 'session', 'agents', 'context', 'effort', 'settings', 'rec', 'cache', 'planfiles',
    'stack', 'view', 'plan', 'place', 'tools', 'handoff', 'compaction', 'status', 'plugins', 'prompt', 'transcript',
    'skip', 'snapshot', 'inspect', 'mcp', 'statusline', 'band', 'apply', 'calls', 'lifecycle', 'update', 'setup', 'turn',
];

export interface KnownImport
{
    readonly from: string;
    readonly to: string;
    readonly task: number;
}

export const KNOWN: readonly KnownImport[] = [
    { from: 'agents', to: 'plan', task: 8 },
    { from: 'cache', to: 'handoff', task: 5 },
    { from: 'handoff', to: 'inspect', task: 2 },
    { from: 'plan', to: 'inspect', task: 2 },
    { from: 'rec', to: 'band', task: 3 },
    { from: 'session', to: 'band', task: 3 },
    { from: 'session', to: 'agents', task: 8 },
    { from: 'session', to: 'plan', task: 8 },
    { from: 'session', to: 'cache', task: 8 },
    { from: 'session', to: 'handoff', task: 8 },
    { from: 'session', to: 'rec', task: 8 },
    { from: 'session', to: 'lifecycle', task: 8 },
    { from: 'session', to: 'prompt', task: 8 },
    { from: 'settings', to: 'tools', task: 4 },
    { from: 'settings', to: 'rec', task: 4 },
    { from: 'settings', to: 'band', task: 4 },
    { from: 'settings', to: 'handoff', task: 4 },
    { from: 'stack', to: 'handoff', task: 6 },
    { from: 'tools', to: 'inspect', task: 2 },
    { from: 'tools', to: 'band', task: 3 },
];

export interface ValueImport
{
    readonly file: string;
    readonly line: number;
    readonly from: string;
    readonly to: string;
}

const STATEMENT = /\b(?:import|export)\s+(type\s+)?((?:(?!\b(?:import|export)\b)[\w\s,{}*$])*?)\s*from\s*(['"])([^'"\n]+)\3/g;
const EFFECTS_OF_FOLDER = /^\.\.\/([^/]+)\/effects$/;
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

function statements(source: string): Statement[]
{
    const found: Statement[] = [];
    for (const match of source.matchAll(STATEMENT))
    {
        const line = source.slice(0, match.index).split('\n').length;
        found.push({ line, isValue: match[1] === undefined && isValueClause(match[2] ?? ''), specifier: match[4] ?? '' });
    }
    return found;
}

export function effectsImports(file: string, source: string): ValueImport[]
{
    const from = FILE_FOLDER.exec(file)?.[1];
    if (from === undefined) return [];
    const imports: ValueImport[] = [];
    for (const statement of statements(source))
    {
        const to = EFFECTS_OF_FOLDER.exec(statement.specifier)?.[1];
        if (statement.isValue && to !== undefined) imports.push({ file, line: statement.line, from, to });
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
