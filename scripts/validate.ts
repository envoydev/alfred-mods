#!/usr/bin/env node
// `claude plugin validate --strict` on what an install receives: a scratch copy of the files git would ship, never the
// folder on disk (shipped-copy.ts). The repo root is the mod; the envoydev catalog lives in envoydev/plugins-marketplaces.
// Two copies: the one an install gets, whose hooks module is the bundle, and one whose hooks module is the source, since
// the checks that read each file (one owner per atom, every call written in full) read the source and not a bundle.
import path from 'node:path';
import { claude, withShippedCopy, type HooksModule } from './shipped-copy.ts';

function validateCopy(label: string, hooksModule: HooksModule): number
{
    return withShippedCopy(`validate-${label}`, ({ copy, fileCount }) =>
    {
        let result = 0;
        // the mod also runs the checks Anthropic's plugin directory makes (an icon, a README, no OS metadata files)
        const runs: [string, string[]][] = [
            ['plugin root', [copy, '--strict']],
            ['mod', [path.join(copy, '.claude-plugin', 'plugin.json'), '--profile', 'directory', '--strict']],
        ];
        for (const [name, args] of runs)
        {
            const r = claude(['plugin', 'validate', ...args]);
            if (r.error) { console.error(`validate: cannot run claude (${r.error.message})`); return 2; }
            if (r.status !== 0) { console.error(`validate: the ${name} failed on the ${label}\n${`${r.stdout}${r.stderr}`.trim()}`); result = 1; }
            else console.log(`validate: the ${name} passed on the ${label} (${args.slice(1).join(' ')}) on the ${fileCount} files git would ship`);
        }
        return result;
    }, hooksModule);
}

const bundle = validateCopy('bundle', 'bundle');
const source = validateCopy('source', 'source');
const code = Math.max(bundle, source);
process.exit(code);
