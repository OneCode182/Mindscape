import { execFileSync } from 'node:child_process';
import { appendFileSync, lstatSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { diagnose, filterSourceFiles } from '@healerlab/vue-doctor/api';

const { values } = parseArgs({ options: { base: { type: 'string' } } });
if (!values.base) throw new Error('Pass --base <git ref>.');

const git = (...args) =>
	execFileSync('/usr/bin/git', args, {
		encoding: 'utf8',
		maxBuffer: 10 * 1024 * 1024,
	});
const root = git('rev-parse', '--show-toplevel').trimEnd();
process.chdir(root);

const base = git(
	'rev-parse',
	'--verify',
	'--end-of-options',
	`${values.base}^{commit}`,
).trim();
const changedPaths = git(
	'diff',
	'--name-only',
	'--no-renames',
	'--diff-filter=AMT',
	'-z',
	`${base}...HEAD`,
	'--',
).split('\0');
const files = filterSourceFiles(changedPaths).filter((file) =>
	lstatSync(file, { throwIfNoEntry: false })?.isFile(),
);

function report(summary) {
	console.log(summary);
	if (process.env.GITHUB_STEP_SUMMARY) {
		appendFileSync(
			process.env.GITHUB_STEP_SUMMARY,
			`### Vue Doctor\n\n${summary}\n`,
		);
	}
}

if (files.length === 0) {
	report('No changed Vue, JavaScript, or TypeScript files.');
} else {
	console.log(`Scanning ${files.length} changed file(s):`);
	for (const file of files) console.log(`  ${JSON.stringify(file)}`);

	const { diagnostics, score } = await diagnose(root, {
		includePaths: files.map((file) => resolve(root, file)),
		lint: true,
		deadCode: false,
	});
	for (const {
		filePath,
		line,
		column,
		severity,
		rule,
		message,
	} of diagnostics) {
		console.log(
			`${JSON.stringify(filePath)}:${line}:${column} [${severity}] ${JSON.stringify(rule)} ${JSON.stringify(message)}`,
		);
	}
	const errors = diagnostics.filter(
		({ severity }) => severity === 'error',
	).length;
	const warnings = diagnostics.length - errors;
	report(
		`Score ${score.score}/100. ${errors} error(s), ${warnings} warning(s).`,
	);
	if (diagnostics.length > 0) process.exitCode = 1;
}
