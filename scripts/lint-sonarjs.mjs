import { execFileSync } from 'node:child_process';
import { lstatSync } from 'node:fs';
import { relative } from 'node:path';
import { parseArgs } from 'node:util';
import { ESLint } from 'eslint';

const { values } = parseArgs({
	options: {
		base: { type: 'string' },
		'fail-on-findings': { type: 'boolean' },
	},
});

if (!values.base) throw new Error('Pass --base <git ref>.');

const git = (...args) =>
	execFileSync('/usr/bin/git', args, { encoding: 'utf8' });
const base = git(
	'rev-parse',
	'--verify',
	'--end-of-options',
	`${values.base}^{commit}`,
).trim();

const files = git(
	'diff',
	'--name-only',
	'--no-renames',
	'--diff-filter=AMT',
	'-z',
	`${base}...HEAD`,
	'--',
)
	.split('\0')
	.filter(
		(file) =>
			/\.(?:vue|[cm]?[jt]s|[jt]sx)$/u.test(file) &&
			lstatSync(file, { throwIfNoEntry: false })?.isFile(),
	);

if (files.length === 0) {
	console.log('No changed JS, TS, or Vue files.');
} else {
	const eslint = new ESLint({ globInputPaths: false, warnIgnored: false });
	const results = await eslint.lintFiles(files);
	let findings = 0;
	let fatalErrors = 0;

	for (const { filePath, messages } of results) {
		for (const { fatal, ruleId, line, column, message } of messages) {
			if (fatal) fatalErrors++;
			else if (ruleId?.startsWith('sonarjs/')) findings++;
			else continue;

			console.log(
				`${relative(process.cwd(), filePath)}:${line}:${column} ${ruleId ?? 'parse error'} ${message}`,
			);
		}
	}

	console.log(
		`ESLint returned ${results.length} file result(s) for ${files.length} changed file(s). SonarJS findings: ${findings}. Fatal errors: ${fatalErrors}.`,
	);
	if (fatalErrors || (findings && values['fail-on-findings'])) {
		process.exitCode = 1;
	}
}
