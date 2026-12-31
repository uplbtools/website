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
	'gradesim.uplb.tools/curricula/BS-Computer-Science/',
	'gradesim.uplb.tools/curricula/BS-Agribusiness-Management-Entrepreneurship/',
	'discord.gg/SrVDgfcrVt',
	'/wiki/',
];

// Each needs a card and a footer link on the home page.
const promotedLinks = [
	'https://crib.stimmie.dev',
	'https://guide.stimmie.dev/freshie/',
	'https://freelance.stimmie.dev',
];

const forbiddenRefs = [
	'uplbtools.me',
];

const allowedStimmieHosts = new Set([
	'crib.stimmie.dev',
	'mc.stimmie.dev',
	'guide.stimmie.dev',
	'freelance.stimmie.dev',
]);

const expectedHubPages = [
	'index.html',
	'about/index.html',
	'people/index.html',
	'press/index.html',
	'privacy/index.html',
	'terms/index.html',
	'transparency/index.html',
];

const expectedWikiPages = [
	'wiki/index.html',
	'wiki/gwa/index.html',
	'wiki/latin-honors/index.html',
	'wiki/scholars/index.html',
	'wiki/scholastic-standing/index.html',
	'wiki/retakes-and-removals/index.html',
	'wiki/shifting/index.html',
	'wiki/using-room-tba/index.html',
	'wiki/section-times/index.html',
	'wiki/glossary/index.html',
	'wiki/jeepney-guide/index.html',
	'wiki/campus-curfew/index.html',
	'wiki/emergency-hotlines/index.html',
	'wiki/upcat-at-uplb/index.html',
	'wiki/fork-for-your-campus/index.html',
];

const errors = [];

for (const link of requiredLinks) {
	if (!html.includes(link)) {
		errors.push(`dist/index.html is missing required link: ${link}`);
	}
}

for (const link of promotedLinks) {
	const count = html.split(`href="${link}"`).length - 1;
	if (count < 2) {
		errors.push(`dist/index.html links to ${link} ${count} times, expected a card and a footer link`);
	}
}

function walkHtmlFiles(dir) {
	const files = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...walkHtmlFiles(full));
		} else if (entry.name.endsWith('.html')) {
			files.push(full);
		}
	}
	return files;
}

const allHtmlFiles = walkHtmlFiles(distDir);
for (const file of allHtmlFiles) {
	const content = fs.readFileSync(file, 'utf8').toLowerCase();
	const rel = path.relative(distDir, file);
	for (const ref of forbiddenRefs) {
		if (content.includes(ref)) {
			errors.push(`dist/${rel} contains forbidden reference: ${ref}`);
		}
	}
	for (const match of content.matchAll(/(?:[a-z0-9-]+\.)*stimmie\.dev/g)) {
		if (!allowedStimmieHosts.has(match[0])) {
			errors.push(`dist/${rel} contains forbidden reference: ${match[0]}`);
		}
	}
}

for (const hubRel of expectedHubPages) {
	const full = path.join(distDir, hubRel);
	if (!fs.existsSync(full)) {
		errors.push(`Missing hub page: dist/${hubRel}`);
	}
}

for (const wikiRel of expectedWikiPages) {
	const full = path.join(distDir, wikiRel);
	if (!fs.existsSync(full)) {
		errors.push(`Missing wiki page: dist/${wikiRel}`);
		continue;
	}
	const raw = fs.readFileSync(full, 'utf8');
	const content = raw.toLowerCase();
	if (content.includes('adsbygoogle') || content.includes('googlesyndication')) {
		errors.push(`dist/${wikiRel} must not include ad scripts`);
	}
	if (content.includes('[unverified:')) {
		errors.push(`dist/${wikiRel} contains unstripped [UNVERIFIED:] tag`);
	}
	if (raw.includes('·')) {
		errors.push(`dist/${wikiRel} contains forbidden interpunct (·)`);
	}
}

if (!fs.existsSync(path.join(distDir, 'pagefind', 'pagefind-ui.js'))) {
	errors.push('Missing Pagefind search index in dist/pagefind/');
}

if (errors.length > 0) {
	for (const err of errors) console.error(`FAIL: ${err}`);
	process.exit(1);
}

console.log(
	`PASS: dist verified (${allHtmlFiles.length} HTML files, ${requiredLinks.length} required hub links, ${expectedWikiPages.length} ad-free wiki pages, 0 forbidden references).`,
);
