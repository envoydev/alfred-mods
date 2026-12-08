#!/usr/bin/env node
// Builds dist/register.mjs, the hooks module Claude Code loads (hooks/hooks.json), from hooks/register.ts. One bundle
// loads about 60 ms faster than the 123 source files (measured 2026-12-08, Claude Code 2.1.339). `--watch` rebuilds on
// save; `--check` builds in memory and fails when dist/register.mjs differs or is missing.
import fs from 'node:fs';
import path from 'node:path';
import { build, context, type BuildOptions, type BuildResult } from 'esbuild';
import { root } from './shipped-copy.ts';

const ENTRY = 'hooks/register.ts';
const OUTPUT = 'dist/register.mjs';
// The bundle's types, so a test that imports it type-checks (TS7016 otherwise, from tsc and from `claude plugin validate`)
const DECLARATIONS = 'dist/register.d.mts';
const DECLARATIONS_TEXT = [
    '// Built by `npm run build` - never edit this file.',
    "import type { Register } from 'claude-code';",
    'export declare const register: Register;',
    '',
].join('\n');
const BANNER = '// Built by `npm run build` from hooks/ - never edit this file. Edit the source and run the build again.';
// What esbuild writes for `export const register`, and the export list it ends with. Claude Code reads the module
// statically and wants `register` declared at the top of the file, so the first becomes the declaration.
const DECLARATION = 'var register = ';
const EXPORT_LIST = 'export {\n  register\n};\n';

const options: BuildOptions = {
    entryPoints: [ENTRY],
    outfile: OUTPUT,
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    external: ['claude-code'],
    jsxFactory: 'h',
    jsxFragment: 'Fragment',
    target: 'es2023',
    absWorkingDir: root,
    write: false,
    // The loader refuses a minified name for `register` and reads `$.noun.method` by name
    minify: false,
    sourcemap: false,
    banner: { js: BANNER },
    logLevel: 'silent',
};

function once(text: string, part: string): void
{
    const count = text.split(part).length - 1;
    if (count !== 1) throw new Error(`build: expected ${JSON.stringify(part.trim().replace(/\s+/g, ' '))} once in the bundle, found ${count}`);
}

// The bundle text with `register` declared as the export, LF endings
export function bundleText(result: BuildResult): string
{
    const file = result.outputFiles?.[0];
    if (!file) throw new Error('build: esbuild gave no output');
    const text = file.text.replace(/\r\n/g, '\n');
    once(text, DECLARATION);
    once(text, EXPORT_LIST);
    return text.replace(DECLARATION, 'export const register = ').replace(EXPORT_LIST, '');
}

function failure(result: BuildResult): string | null
{
    return result.errors.length === 0 ? null : result.errors.map((e) => `${e.location ? `${e.location.file}:${e.location.line} ` : ''}${e.text}`).join('\n');
}

// Every file the build writes, by path from the repo root
function filesOf(text: string): [string, string][]
{
    return [[OUTPUT, text], [DECLARATIONS, DECLARATIONS_TEXT]];
}

function save(text: string): void
{
    for (const [file, content] of filesOf(text))
    {
        fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
        fs.writeFileSync(path.join(root, file), content);
        console.log(`build: wrote ${file} (${Buffer.byteLength(content)} bytes)`);
    }
}

function staleFiles(text: string): string[]
{
    return filesOf(text).filter(([file, content]) =>
    {
        const target = path.join(root, file);
        return !fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== content;
    }).map(([file]) => file);
}

async function main(): Promise<number>
{
    const mode = process.argv[2];
    if (mode !== undefined && mode !== '--watch' && mode !== '--check') { console.error('usage: build.ts [--watch | --check]'); return 2; }
    if (mode === '--watch')
    {
        const watching = await context({
            ...options,
            plugins: [{
                name: 'emit',
                setup(b)
                {
                    b.onEnd((result) =>
                    {
                        const why = failure(result);
                        if (why !== null) { console.error(`build: ${why}`); return; }
                        try { save(bundleText(result)); }
                        catch (e) { console.error(e instanceof Error ? e.message : e); }
                    });
                },
            }],
        });
        await watching.watch();
        console.log(`build: watching hooks/ - the bundle is rebuilt on save`);
        return await new Promise<number>(() => undefined);
    }
    const result = await build(options);
    const why = failure(result);
    if (why !== null) { console.error(`build: ${why}`); return 1; }
    const text = bundleText(result);
    if (mode === '--check')
    {
        const stale = staleFiles(text);
        if (stale.length === 0) { console.log(`build:check ${OUTPUT} and ${DECLARATIONS} are current`); return 0; }
        console.error(`build:check ${stale.join(', ')} missing or different from a fresh build - run \`npm run build\` and commit ${stale.length === 1 ? 'it' : 'them'}`);
        return 1;
    }
    save(text);
    return 0;
}

process.exit(await main().catch((e: unknown) => { console.error(e instanceof Error ? e.message : e); return 1; }));
