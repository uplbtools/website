import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
	console.error(`Missing ${indexPath}. Run "npm run build" first.`);
	process.exit(1);
}

const html = fs.readFileSync(indexPath, 'utf8');

const requiredLinks = [
	'room-tba.uplb.tools',
	'gradesim.uplb.tools',
	'discord.gg/SrVDgfcrVt'
];

const forbiddenRefs = [
	'uplbtools.me',
	'stimmie.dev'
];

const errors = [];

for (const link of requiredLinks) {
	if (!html.includes(link)) {
		errors.push(`dist/index.html is missing required link: ${link}`);
	}
}

for (const ref of forbiddenRefs) {
	if (html.toLowerCase().includes(ref)) {
		errors.push(`dist/index.html contains forbidden reference: ${ref}`);
	}
}

if (errors.length > 0) {
	for (const err of errors) console.error(`FAIL: ${err}`);
	process.exit(1);
}

console.log(`PASS: dist/index.html verified (${requiredLinks.length} required links present, 0 forbidden references).`);
