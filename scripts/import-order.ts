#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { effectsImports, KNOWN, logicFindings, ORDER, orderFindings, type ValueImport } from './import-order-rules.ts';

const root = path.resolve(import.meta.dirname, '..');
const hooks = path.join(root, 'hooks');
const SOURCE_FILE = /\.tsx?$/;

const findings: string[] = [];
const imports: ValueImport[] = [];
for (const folder of fs.readdirSync(hooks, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort())
{
    const names = fs.readdirSync(path.join(hooks, folder), { withFileTypes: true })
        .filter((entry) => entry.isFile() && SOURCE_FILE.test(entry.name))
        .map((entry) => entry.name)
        .sort();
    for (const name of names)
    {
        const file = `hooks/${folder}/${name}`;
        const source = fs.readFileSync(path.join(hooks, folder, name), 'utf8');
        if (/^effects\.tsx?$/.test(name)) imports.push(...effectsImports(file, source));
        else findings.push(...logicFindings(file, source));
    }
}
findings.push(...orderFindings(imports, ORDER, KNOWN));

if (findings.length > 0)
{
    for (const finding of findings) console.error(`import-order: ${finding}`);
    process.exit(1);
}
console.log(`import-order: ${imports.length} imports between effects files, all down the order (${KNOWN.length} known)`);
