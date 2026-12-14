import fs from "node:fs";
import path from "node:path";

export interface WikiGuide {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  summary: string;
  unverifiedCount: number;
  gradeSimHref: string;
  gradeSimLabel: string;
  headings: { id: string; text: string }[];
  html: string;
}

interface GuideMeta {
  slug: string;
  shortTitle: string;
  summary: string;
  gradeSimHref: string;
  gradeSimLabel: string;
}

const GUIDE_ORDER: GuideMeta[] = [
  {
    slug: "gwa",
    shortTitle: "GWA Formula & Marks",
    summary: "Unit-weighted formula, excluded courses (HK/PE, NSTP), and how INC, DRP, 4.0, and 5.0 count.",
    gradeSimHref: "https://gradesim.uplb.tools",
    gradeSimLabel: "Calculate your GWA in Elbi GradeSim",
  },
  {
    slug: "latin-honors",
    shortTitle: "Latin Honors",
    summary: "Summa (1.20), Magna (1.45), and Cum Laude (1.75) cutoffs, extra electives, residency, and underload rules.",
    gradeSimHref: "https://gradesim.uplb.tools",
    gradeSimLabel: "Check your Latin honors target in Elbi GradeSim",
  },
  {
    slug: "scholars",
    shortTitle: "US & CS Recognition",
    summary: "University Scholar (1.45) and College Scholar (1.75) semestral cutoffs and 15-unit load rules.",
    gradeSimHref: "https://gradesim.uplb.tools",
    gradeSimLabel: "Test your semestral GWA in Elbi GradeSim",
  },
  {
    slug: "scholastic-standing",
    shortTitle: "Scholastic Standing",
    summary: "Good Standing, Warning, Probation, Dismissal, and Permanent Disqualification unit-share tiers.",
    gradeSimHref: "https://gradesim.uplb.tools",
    gradeSimLabel: "Simulate term grades in Elbi GradeSim",
  },
  {
    slug: "retakes-and-removals",
    shortTitle: "Retakes & 4.0 Removals",
    summary: "One-year removal exam window for 4.00 grades and why retaking a 5.00 keeps both grades in GWA.",
    gradeSimHref: "https://gradesim.uplb.tools",
    gradeSimLabel: "Model a retake or removal in Elbi GradeSim",
  },
  {
    slug: "shifting",
    shortTitle: "Shifting & Transfers",
    summary: "30-unit minimum, S1/S2/T1/T2 eligibility, college screening, and course crediting rules.",
    gradeSimHref: "https://gradesim.uplb.tools/curricula",
    gradeSimLabel: "Compare degree checklists in Elbi GradeSim",
  },
];

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function renderInline(raw: string): string {
  // Handle inline [UNVERIFIED: ...] inside list items, paragraphs, or table cells.
  const parts = raw.split(/(`\[UNVERIFIED:[^\]]+\]`|\[UNVERIFIED:[^\]]+\])/g);
  return parts
    .map((part) => {
      const unverifiedMatch = part.match(/^`?\[UNVERIFIED:\s*([^\]]+)\]`?$/);
      if (unverifiedMatch) {
        const note = escapeHtml(unverifiedMatch[1].trim());
        return `<span class="wiki-unverified-inline" role="note"><span class="wiki-unverified-tag">Needs verification</span> ${note}</span>`;
      }

      let s = escapeHtml(part);
      // Markdown links [label](url)
      s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, href: string) => {
        const isExternal = /^https?:\/\//.test(href);
        if (isExternal) {
          return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
        }
        const normalizedHref = href.endsWith("/") ? href : `${href}/`;
        return `<a href="${normalizedHref}">${label}</a>`;
      });
      // Autolinks <https://...>
      s = s.replace(/&lt;(https?:\/\/[^&\s]+)&gt;/g, (_m, url: string) => {
        const display = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
        return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="wiki-source-url">${display}</a>`;
      });
      // Inline code
      s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
      // Strong
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      // Emphasis
      s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      return s;
    })
    .join("");
}

function parseFrontmatter(source: string): {
  meta: Record<string, string>;
  body: string;
} {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: source };
  }
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    meta[key] = val;
  }
  return { meta, body: match[2] };
}

function renderMarkdown(body: string): {
  html: string;
  headings: { id: string; text: string }[];
  unverifiedCount: number;
} {
  const lines = body.split(/\r?\n/);
  const out: string[] = [];
  const headings: { id: string; text: string }[] = [];
  const unverifiedCount = (body.match(/\[UNVERIFIED:/g) || []).length;

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Skip top-level H1 (rendered by the page template header)
    if (trimmed.startsWith("# ") && !trimmed.startsWith("## ")) {
      i++;
      continue;
    }

    // Standalone [UNVERIFIED: ...] block
    const standaloneUnverified = trimmed.match(/^`?\[UNVERIFIED:\s*([^\]]+)\]`?$/);
    if (standaloneUnverified) {
      const note = escapeHtml(standaloneUnverified[1].trim());
      out.push(
        `<aside class="wiki-callout-unverified" role="note"><span class="wiki-unverified-tag">Needs verification</span><p>${note}</p></aside>`,
      );
      i++;
      continue;
    }

    // Headings H2 / H3
    if (trimmed.startsWith("## ")) {
      const text = trimmed.slice(3).trim();
      const id = slugifyHeading(text);
      headings.push({ id, text });
      out.push(`<h2 id="${id}">${renderInline(text)}</h2>`);
      i++;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      const text = trimmed.slice(4).trim();
      const id = slugifyHeading(text);
      out.push(`<h3 id="${id}">${renderInline(text)}</h3>`);
      i++;
      continue;
    }

    // Fenced code blocks
    if (trimmed.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // closing fence
      out.push(`<pre class="wiki-formula"><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    // Tables
    if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|\s*[-:]+/.test(lines[i + 1].trim())) {
      const headerCells = trimmed
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(
          lines[i]
            .trim()
            .slice(1, -1)
            .split("|")
            .map((c) => c.trim()),
        );
        i++;
      }
      const thead = `<thead><tr>${headerCells.map((c) => `<th scope="col">${renderInline(c)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((row) => `<tr>${row.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      out.push(`<div class="table-scroll"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered list
    if (trimmed.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(`<li>${renderInline(lines[i].trim().slice(2))}</li>`);
        i++;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^\d+\.\s+/, ""))}</li>`);
        i++;
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("- ") &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().startsWith("```") &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^`?\[UNVERIFIED:/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${renderInline(paraLines.join(" "))}</p>`);
  }

  return { html: out.join("\n"), headings, unverifiedCount };
}

let cachedGuides: WikiGuide[] | null = null;

export function getAllWikiGuides(): WikiGuide[] {
  if (cachedGuides) return cachedGuides;

  const wikiDir = path.resolve("src/data/wiki");
  cachedGuides = GUIDE_ORDER.map((entry) => {
    const filePath = path.join(wikiDir, `${entry.slug}.md`);
    const raw = fs.readFileSync(filePath, "utf8");
    const { meta, body } = parseFrontmatter(raw);
    const rendered = renderMarkdown(body);
    return {
      slug: entry.slug,
      title: meta.title || entry.shortTitle,
      shortTitle: entry.shortTitle,
      description: meta.description || entry.summary,
      summary: entry.summary,
      unverifiedCount: rendered.unverifiedCount,
      gradeSimHref: entry.gradeSimHref,
      gradeSimLabel: entry.gradeSimLabel,
      headings: rendered.headings,
      html: rendered.html,
    };
  });

  return cachedGuides;
}

export function getWikiGuide(slug: string): WikiGuide | undefined {
  return getAllWikiGuides().find((g) => g.slug === slug);
}
