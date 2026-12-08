#!/usr/bin/env node
// `claude plugin test` on a scratch copy of the files git would ship, never the folder on disk (shipped-copy.ts): a
// git-ignored copy of the repo under docs/superpowers/ would add its tests to the run, or pass its 1000-file limit.
// The copy's hooks/hooks.json names hooks/register.ts, so the tests run the source; tests/dist/bundle.test.ts checks the
// bundle's wiring against it.
import { spawnSync } from 'node:child_process';
import { claude, root, withShippedCopy } from './shipped-copy.ts';

const order = spawnSync(process.execPath, ['scripts/import-order.ts'], { cwd: root, stdio: 'inherit' });
if (order.status !== 0) process.exit(order.status ?? 1);

const code = withShippedCopy('test', ({ copy, fileCount }) =>
{
    console.log(`test: claude plugin test on the ${fileCount} files git would ship`);
    const r = claude(['plugin', 'test', copy], 'inherit');
    if (r.error) { console.error(`test: cannot run claude (${r.error.message})`); return 2; }
    return r.status ?? 1;
}, 'source');
process.exit(code);
