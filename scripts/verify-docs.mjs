#!/usr/bin/env node
/**
 * Zero-dependency verification suite for axzora-docs.
 * Fails with exit code 1 if any content, link, layout, or config invariant is violated.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

const failures = [];
const passes = [];

function pass(name, detail = "") {
  passes.push({ name, detail });
}

function fail(name, detail) {
  failures.push({ name, detail });
}

function readRel(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function existsRel(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

function collectFiles(dir, exts, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "_site" || entry.name === "node_modules") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, exts, results);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(path.relative(ROOT, full));
    }
  }
  return results.sort();
}

const rootMdFiles = fs
  .readdirSync(ROOT)
  .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
  .sort();

const allContentFiles = collectFiles(ROOT, [".md", ".html"]);

// 1. Check for unprefixed root-relative internal links
{
  const mdLinkRe = /\]\(\s*(\/(?:(?:services|docs|releases|contact|work)\/?)?)\s*(?:#[^)]*)?\)/g;
  const htmlHrefRe = /href\s*=\s*["'](\/(?:(?:services|docs|releases|contact|work)\/?)?)(?:#[^"']*)?["']/g;
  const badLinks = [];

  for (const rel of allContentFiles) {
    if (rel === "README.md") continue;
    const text = readRel(rel);
    // Strip fenced code blocks before checking links
    const stripped = text.replace(/```[\s\S]*?```/g, "");
    for (const re of [mdLinkRe, htmlHrefRe]) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(stripped)) !== null) {
        badLinks.push(`${rel}: unprefixed link "${m[1]}"`);
      }
    }
  }

  if (badLinks.length === 0) {
    pass("internal-links", `Verified ${allContentFiles.length} content files have zero unprefixed root-relative internal links`);
  } else {
    fail("internal-links", badLinks.join("; "));
  }
}

// 2. Check nav semantics & active state
{
  const nav = readRel("_includes/nav.md");
  const problems = [];
  if (!/<nav\b[^>]*aria-label="Primary"/.test(nav)) {
    problems.push('_includes/nav.md missing <nav aria-label="Primary">');
  }
  if (!nav.includes('aria-current="page"')) {
    problems.push('_includes/nav.md missing aria-current="page"');
  }
  for (const route of ["/", "/services/", "/docs/", "/releases/", "/contact/"]) {
    if (!nav.includes(`'${route}' | relative_url`) && !nav.includes(`"${route}" | relative_url`)) {
      problems.push(`_includes/nav.md missing relative_url for ${route}`);
    }
  }
  if (problems.length === 0) {
    pass("nav-semantics", "Semantic <nav aria-label=\"Primary\"> with relative_url and aria-current=\"page\"");
  } else {
    fail("nav-semantics", problems.join("; "));
  }
}

// 3. Check zero placeholder templates (and work.md removed)
{
  const badPlaceholders = [];
  if (existsRel("work.md")) {
    badPlaceholders.push("work.md still exists");
  }
  const placeholderPatterns = [
    /\[Project name\]/i,
    /<!--\s*REPLACE\b/i,
    /\bREPLACE\s+the\s+placeholders\b/i,
    /\[industry\]/i,
    /\[what you built\]/i,
  ];
  for (const rel of allContentFiles) {
    const text = readRel(rel);
    for (const pat of placeholderPatterns) {
      if (pat.test(text)) {
        badPlaceholders.push(`${rel} matched ${pat}`);
      }
    }
  }
  if (badPlaceholders.length === 0) {
    pass("no-placeholders", "No template placeholders or work.md boilerplate found");
  } else {
    fail("no-placeholders", badPlaceholders.join("; "));
  }
}

// 4. Check zero private LAN IPs
{
  const lanMatches = [];
  const lanRe = /192\.168\.\d+\.\d+/g;
  for (const rel of allContentFiles) {
    const text = readRel(rel);
    const hits = text.match(lanRe);
    if (hits) {
      lanMatches.push(`${rel}: ${hits.join(", ")}`);
    }
  }
  if (lanMatches.length === 0) {
    pass("no-private-lan-ips", "Zero 192.168.x.x private LAN IPs across all content files");
  } else {
    fail("no-private-lan-ips", lanMatches.join("; "));
  }
}

// 5. Validate YAML frontmatter on all site pages & _config.yml
{
  const fmProblems = [];
  if (rootMdFiles.length === 0) {
    fmProblems.push("No root site markdown pages found");
  }
  for (const rel of rootMdFiles) {
    const text = readRel(rel);
    const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
    if (!m) {
      fmProblems.push(`${rel}: missing or unclosed YAML frontmatter`);
      continue;
    }
    const yaml = m[1];
    const keys = new Map();
    for (const line of yaml.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.+)$/);
      if (!kv) {
        fmProblems.push(`${rel}: invalid frontmatter line "${line}"`);
        continue;
      }
      keys.set(kv[1], kv[2].trim());
    }
    if (!keys.get("layout")) fmProblems.push(`${rel}: missing layout in frontmatter`);
    if (!keys.get("title")) fmProblems.push(`${rel}: missing title in frontmatter`);
    if (rel !== "index.md") {
      const permalink = keys.get("permalink");
      if (!permalink || !/^\/[a-z0-9-]+\/$/.test(permalink)) {
        fmProblems.push(`${rel}: missing or invalid permalink "${permalink ?? ""}"`);
      }
    }
  }

  const config = readRel("_config.yml");
  if (!/^url:\s*["']?https:\/\/axzoraharry\.github\.io["']?/m.test(config)) {
    fmProblems.push('_config.yml missing url: "https://axzoraharry.github.io"');
  }
  if (!/^baseurl:\s*["']\/axzora-docs["']/m.test(config)) {
    fmProblems.push('_config.yml missing baseurl: "/axzora-docs"');
  }
  if (!/^theme:\s*jekyll-theme-minimal/m.test(config)) {
    fmProblems.push("_config.yml missing theme: jekyll-theme-minimal");
  }

  if (fmProblems.length === 0) {
    pass("frontmatter-and-config", `Valid YAML frontmatter on ${rootMdFiles.join(", ")} and valid _config.yml`);
  } else {
    fail("frontmatter-and-config", fmProblems.join("; "));
  }
}

// 6. Validate stylesheet entrypoint & responsive table CSS
{
  const cssProblems = [];
  if (existsRel("assets/css/main.scss")) {
    cssProblems.push("Dead assets/css/main.scss still exists");
  }
  if (!existsRel("assets/css/style.scss")) {
    cssProblems.push("assets/css/style.scss is missing");
  } else {
    const styleScss = readRel("assets/css/style.scss");
    if (!/^---\r?\n---\r?\n/.test(styleScss)) {
      cssProblems.push("assets/css/style.scss must start with empty YAML frontmatter (---)");
    }
    if (!styleScss.includes('@import "{{ site.theme }}";')) {
      cssProblems.push('assets/css/style.scss must import "{{ site.theme }}"');
    }
    if (!styleScss.includes('@import "base";')) {
      cssProblems.push('assets/css/style.scss must import "base"');
    }
  }
  if (!existsRel("_sass/base.scss")) {
    cssProblems.push("_sass/base.scss is missing");
  } else {
    const baseScss = readRel("_sass/base.scss");
    if (!/table\s*\{[\s\S]*overflow-x:\s*auto/.test(baseScss)) {
      cssProblems.push("_sass/base.scss missing responsive table overflow-x: auto");
    }
    if (!/table\s*\{[\s\S]*display:\s*block/.test(baseScss)) {
      cssProblems.push("_sass/base.scss missing responsive table display: block");
    }
    if (!/table\s*\{[\s\S]*max-width:\s*100%/.test(baseScss)) {
      cssProblems.push("_sass/base.scss missing responsive table max-width: 100%");
    }
  }
  if (cssProblems.length === 0) {
    pass("stylesheet-and-responsive-css", "assets/css/style.scss imports {{ site.theme }} + base with responsive table rules");
  } else {
    fail("stylesheet-and-responsive-css", cssProblems.join("; "));
  }
}

// 7. Validate favicon setup
{
  const favProblems = [];
  if (!existsRel("_includes/head-custom.html")) {
    favProblems.push("_includes/head-custom.html is missing");
  } else {
    const headCustom = readRel("_includes/head-custom.html");
    if (!headCustom.includes('rel="icon"')) {
      favProblems.push('_includes/head-custom.html missing rel="icon"');
    }
    if (!headCustom.includes("relative_url")) {
      favProblems.push("_includes/head-custom.html should reference favicon via relative_url");
    }
  }
  if (!existsRel("assets/favicon.svg")) {
    favProblems.push("assets/favicon.svg is missing");
  }
  if (favProblems.length === 0) {
    pass("favicon", "_includes/head-custom.html wires assets/favicon.svg with relative_url");
  } else {
    fail("favicon", favProblems.join("; "));
  }
}

// 8. Validate contact.md line breaks
{
  const contact = readRel("contact.md");
  const lines = contact.split(/\r?\n/);
  const contactProblems = [];

  for (let i = 0; i < lines.length - 1; i++) {
    const cur = lines[i];
    const next = lines[i + 1];
    // Catch collapsed metadata lines like "**Email:** ...\n**Phone:** ..."
    if (/^\*\*(Email|Phone|GitHub):\*\*/.test(cur) && /^\*\*(Email|Phone|GitHub):\*\*/.test(next)) {
      if (!cur.endsWith("  ") && !cur.trimEnd().endsWith("<br>") && !cur.trimEnd().endsWith("<br/>")) {
        contactProblems.push(`Collapsed contact lines at line ${i + 1}: "${cur}"`);
      }
    }
    if (cur.includes("**Axzora Private Limited**") && next.trim() === "Hyderabad, India") {
      if (!cur.endsWith("  ") && !cur.trimEnd().endsWith("<br>") && !cur.trimEnd().endsWith("<br/>")) {
        contactProblems.push(`Collapsed address lines at line ${i + 1}: "${cur}"`);
      }
    }
  }

  if (contactProblems.length === 0) {
    pass("contact-line-breaks", "contact.md formats contact metadata and company address with proper line breaks");
  } else {
    fail("contact-line-breaks", contactProblems.join("; "));
  }
}

// 9. Validate docs.md schema, ports, and links
{
  const docs = readRel("docs.md");
  const docsProblems = [];
  if (/```jsonc\b/.test(docs)) {
    docsProblems.push("docs.md still contains ```jsonc code fence");
  }
  const jsonBlock = docs.match(/```json\r?\n([\s\S]*?)\r?\n```/);
  if (!jsonBlock) {
    docsProblems.push("docs.md missing ```json OTA manifest block");
  } else {
    try {
      const parsed = JSON.parse(jsonBlock[1]);
      if (parsed.ok !== true) docsProblems.push('OTA manifest JSON missing "ok": true');
      if (typeof parsed.sha256 !== "string" || !/^[a-f0-9]{64}$/.test(parsed.sha256)) {
        docsProblems.push('OTA manifest JSON missing valid 64-hex "sha256"');
      }
    } catch (err) {
      docsProblems.push(`OTA manifest JSON is invalid: ${err.message}`);
    }
  }
  if (!docs.includes("https://github.com/axzoraharry/axzora-docs/issues/new")) {
    docsProblems.push("docs.md missing https://github.com/axzoraharry/axzora-docs/issues/new link");
  }
  if (/\b109\s*MB\b/i.test(docs)) {
    docsProblems.push("docs.md still contains stale 109 MB APK size");
  }
  for (const port of [":8787", ":8800", ":8899", ":8092", ":8096", ":8097"]) {
    if (!docs.includes(port)) {
      docsProblems.push(`docs.md missing documented port ${port}`);
    }
  }
  if (docsProblems.length === 0) {
    pass("docs-accuracy", "docs.md OTA JSON, ports, issue link, and APK size verified");
  } else {
    fail("docs-accuracy", docsProblems.join("; "));
  }
}

// 10. Validate releases.md completeness & accuracy
{
  const releases = readRel("releases.md");
  const relProblems = [];
  for (const ver of ["v18.51", "v18.52", "v18.53", "v18.54", "v18.55", "v18.56", "v18.57", "v18.58", "v18.59"]) {
    if (!releases.includes(`releases/tag/${ver}`)) {
      relProblems.push(`releases.md missing release link for ${ver}`);
    }
  }
  if (!releases.includes("a96efe1a97d9e64cf8f8ec32b6cb3c04328c6c30727e08f5357c136b0b5f6694")) {
    relProblems.push("releases.md missing official v18.59 SHA-256 checksum");
  }
  if (releases.includes("releases/tag/v18.23")) {
    relProblems.push("releases.md still links to assetless v18.23 tag");
  }
  if (!/\|\s*18\.23\s*\|\s*215\s*\|[^|\n]*\|[^|\n]*\|\s*↑ v18\.34\s*\|/.test(releases)) {
    relProblems.push("releases.md 18.23 row should point to ↑ v18.34");
  }
  if (/\b109\s*MB\b/i.test(releases)) {
    relProblems.push("releases.md still contains stale 109 MB APK size");
  }
  if (relProblems.length === 0) {
    pass("releases-completeness", "releases.md covers v18.51–v18.59, official v18.59 SHA-256, and redirects assetless v18.23 to v18.34");
  } else {
    fail("releases-completeness", relProblems.join("; "));
  }
}

// 11. Validate CI workflow hardening
{
  const ci = readRel(".github/workflows/ci.yml");
  const ciProblems = [];
  if (!/permissions:\s*\r?\n\s+contents:\s*read/.test(ci)) {
    ciProblems.push(".github/workflows/ci.yml missing explicit permissions: { contents: read }");
  }
  if (!ci.includes("node scripts/verify-docs.mjs")) {
    ciProblems.push(".github/workflows/ci.yml does not run node scripts/verify-docs.mjs");
  }
  if (ciProblems.length === 0) {
    pass("ci-workflow", ".github/workflows/ci.yml enforces contents: read and runs verify-docs.mjs");
  } else {
    fail("ci-workflow", ciProblems.join("; "));
  }
}

for (const item of passes) {
  console.log(`PASS [${item.name}] ${item.detail}`);
}
for (const item of failures) {
  console.error(`FAIL [${item.name}] ${item.detail}`);
}

console.log(`\nSummary: ${passes.length} passed, ${failures.length} failed.`);
process.exit(failures.length === 0 ? 0 : 1);
