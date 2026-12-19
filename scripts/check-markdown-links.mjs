#!/usr/bin/env node
// check-markdown-links.mjs — zero-dependency relative link checker for Markdown.
//
// Scans .md files for relative links and image paths (inline Markdown links and
// images, reference definitions, and HTML src/href attributes) and reports the
// ones whose target does not exist on disk.
//
// Usage:
//   node scripts/check-markdown-links.mjs [options] [paths...]
//
// Options:
//   --strict        Exit with code 1 when broken links are found (default: report only, exit 0)
//   --json          Print a JSON report instead of text
//   --root <dir>    Repository root to scan (default: current working directory)
//   --check-anchors Also verify #fragments against headings in the target Markdown file
//   -h, --help      Show this help
//
// Ignored: fenced code blocks, inline code spans, external links (any URI scheme
// such as http:, https:, mailto:, and protocol-relative //host links), same-file
// anchors (#...), root-relative paths (/...), and bare domains without a scheme
// (e.g. [TinyLetter](tinyletter.com)), which are listed separately as "external".

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SKIP_DIRS = new Set(['.git', 'node_modules']);
const SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
const BARE_DOMAIN_RE = /^(?:www\.)?(?:[a-z0-9-]+\.)+(?:com|org|net|io|co|dev|app|ai|me|info|biz|edu|gov|ua|uk|de|eu|us)(?:[/?#].*)?$/i;

export function parseArgs(argv) {
  const opts = { strict: false, json: false, root: process.cwd(), checkAnchors: false, help: false, paths: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--strict') opts.strict = true;
    else if (a === '--json') opts.json = true;
    else if (a === '--check-anchors') opts.checkAnchors = true;
    else if (a === '-h' || a === '--help') opts.help = true;
    else if (a === '--root') opts.root = path.resolve(argv[++i] ?? '.');
    else if (a.startsWith('--root=')) opts.root = path.resolve(a.slice('--root='.length));
    else if (a.startsWith('--')) throw new Error('Unknown option: ' + a);
    else opts.paths.push(a);
  }
  return opts;
}

export function findMarkdownFiles(root, paths = []) {
  const out = [];
  const visit = (p) => {
    let st;
    try { st = fs.statSync(p); } catch { return; }
    if (st.isDirectory()) {
      for (const name of fs.readdirSync(p).sort()) {
        if (SKIP_DIRS.has(name)) continue;
        visit(path.join(p, name));
      }
    } else if (st.isFile() && /\.md$/i.test(p)) {
      out.push(p);
    }
  };
  if (paths.length === 0) visit(root);
  else for (const p of paths) visit(path.resolve(root, p));
  return [...new Set(out)].sort();
}

// Blank out fenced code blocks (keeping line numbers). Fences: up to 3 spaces of
// indentation, a run of 3+ backticks or tildes, closed by a fence of the same
// character at least as long. An unclosed fence runs to the end of the file.
export function stripCodeFences(text) {
  let open = null;
  return text.split('\n').map((line) => {
    const m = /^ {0,3}(\x60{3,}|~{3,})(.*)$/.exec(line);
    if (open) {
      if (m && m[1][0] === open.char && m[1].length >= open.len && m[2].trim() === '') open = null;
      return '';
    }
    if (m && !(m[1][0] === '\x60' && m[2].includes('\x60'))) {
      open = { char: m[1][0], len: m[1].length };
      return '';
    }
    return line;
  });
}

// Replace inline code spans with spaces, keeping positions.
export function stripInlineCode(line) {
  return line.replace(/(\x60+)([\s\S]*?[^\x60])\1(?!\x60)/g, (m) => ' '.repeat(m.length));
}

function readParenDestination(s, start) {
  let i = start;
  while (i < s.length && /\s/.test(s[i])) i++;
  if (s[i] === '<') {
    const close = s.indexOf('>', i + 1);
    if (close === -1) return null;
    const dest = s.slice(i + 1, close);
    const end = s.indexOf(')', close);
    return end === -1 ? null : { dest, end };
  }
  let depth = 0;
  let dest = '';
  for (; i < s.length; i++) {
    const c = s[i];
    if (c === '\\' && i + 1 < s.length) { dest += s[i + 1]; i++; continue; }
    if (/\s/.test(c)) break;
    if (c === '(') depth++;
    if (c === ')') {
      if (depth === 0) return { dest, end: i };
      depth--;
    }
    dest += c;
  }
  const end = s.indexOf(')', i);
  return end === -1 ? null : { dest, end };
}

// Extract link targets from one (code-stripped) line.
// Returns [{ target, kind }] where kind is 'link' | 'image'.
export function extractTargets(line) {
  const found = [];
  const linkRe = /(!?)\[(?:[^\]\\]|\\.)*\]\(/g;
  let m;
  while ((m = linkRe.exec(line))) {
    const r = readParenDestination(line, m.index + m[0].length);
    if (!r) continue;
    found.push({ target: r.dest, kind: m[1] === '!' ? 'image' : 'link', index: m.index });
    linkRe.lastIndex = r.end + 1;
  }
  const ref = /^ {0,3}\[([^\]^][^\]]*)\]:\s*(<[^>]*>|\S+)/.exec(line);
  if (ref) {
    const t = ref[2].startsWith('<') ? ref[2].slice(1, -1) : ref[2];
    found.push({ target: t, kind: 'link', index: ref.index });
  }
  const htmlRe = /\b(src|href)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  while ((m = htmlRe.exec(line))) {
    found.push({ target: m[2] ?? m[3] ?? '', kind: m[1].toLowerCase() === 'src' ? 'image' : 'link', index: m.index });
  }
  return found.sort((a, b) => a.index - b.index);
}

// Classify a raw target: { type: 'skip' | 'external' | 'anchor' | 'relative', ... }
export function classifyTarget(raw) {
  const t = raw.trim();
  if (!t) return { type: 'skip' };
  if (t.startsWith('#')) return { type: 'anchor', fragment: t.slice(1) };
  if (t.startsWith('//')) return { type: 'skip' };
  if (t.startsWith('/')) return { type: 'skip' };
  if (SCHEME_RE.test(t)) return { type: 'skip' };
  if (BARE_DOMAIN_RE.test(t)) return { type: 'external', target: t };
  const hash = t.indexOf('#');
  let p = hash === -1 ? t : t.slice(0, hash);
  const fragment = hash === -1 ? '' : t.slice(hash + 1);
  const q = p.indexOf('?');
  if (q !== -1) p = p.slice(0, q);
  if (!p) return { type: 'anchor', fragment };
  let decoded = p;
  try { decoded = decodeURIComponent(p); } catch { /* keep raw on malformed escapes */ }
  return { type: 'relative', path: decoded, fragment };
}

export function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[\x60*_~]/g, '')
    .replace(/[^\p{L}\p{N}\p{M}\s-]/gu, '')
    .replace(/\s/g, '-');
}

export function headingSlugs(text) {
  const slugs = new Set();
  const seen = new Map();
  for (const line of stripCodeFences(text)) {
    const m = /^ {0,3}#{1,6}\s+(.*?)\s*#*\s*$/.exec(line);
    if (!m) {
      const id = /\b(?:id|name)\s*=\s*"([^"]+)"/.exec(line);
      if (id) slugs.add(id[1]);
      continue;
    }
    const base = slugify(m[1]);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    slugs.add(n === 0 ? base : base + '-' + n);
  }
  return slugs;
}

function anchorExists(file, fragment) {
  if (!fragment || !/\.md$/i.test(file)) return true;
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { return true; }
  let frag = fragment;
  try { frag = decodeURIComponent(fragment); } catch { /* keep */ }
  return headingSlugs(text).has(frag.toLowerCase());
}

export function checkFiles(root, files, { checkAnchors = false } = {}) {
  const broken = [];
  const external = [];
  let linksChecked = 0;
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    const lines = stripCodeFences(text);
    const relFile = path.relative(root, file).split(path.sep).join('/');
    lines.forEach((rawLine, idx) => {
      const line = stripInlineCode(rawLine);
      for (const { target, kind } of extractTargets(line)) {
        const c = classifyTarget(target);
        const entry = { file: relFile, line: idx + 1, target, kind };
        if (c.type === 'external') { external.push(entry); continue; }
        if (c.type === 'skip') continue;
        if (c.type === 'anchor') {
          if (!checkAnchors) continue;
          linksChecked++;
          if (!anchorExists(file, c.fragment)) broken.push({ ...entry, reason: 'missing anchor' });
          continue;
        }
        linksChecked++;
        const resolved = path.resolve(path.dirname(file), c.path);
        if (!fs.existsSync(resolved)) {
          broken.push({ ...entry, reason: 'missing target' });
        } else if (checkAnchors && c.fragment && !anchorExists(resolved, c.fragment)) {
          broken.push({ ...entry, reason: 'missing anchor' });
        }
      }
    });
  }
  return { filesScanned: files.length, linksChecked, broken, external };
}

export function formatText(report, { strict }) {
  const out = [];
  for (const b of report.broken) {
    out.push(b.file + ':' + b.line + ': ' + (b.kind === 'image' ? 'broken image' : 'broken link') + ' -> ' + b.target + ' (' + b.reason + ')');
  }
  out.push('');
  out.push('Scanned ' + report.filesScanned + ' Markdown files, checked ' + report.linksChecked + ' relative links.');
  out.push('Broken: ' + report.broken.length + (report.broken.length ? ' in ' + new Set(report.broken.map((b) => b.file)).size + ' files' : ''));
  if (report.external.length) {
    out.push('Skipped ' + report.external.length + ' bare-domain links without a scheme (treated as external):');
    for (const e of report.external) out.push('  ' + e.file + ':' + e.line + ' -> ' + e.target);
  }
  if (report.broken.length && !strict) out.push('Report mode: exiting 0. Re-run with --strict to fail on broken links.');
  return out.join('\n');
}

export function main(argv = process.argv.slice(2), io = console) {
  let opts;
  try { opts = parseArgs(argv); } catch (e) { io.error(e.message); return 2; }
  if (opts.help) {
    io.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n'));
    return 0;
  }
  const files = findMarkdownFiles(opts.root, opts.paths);
  const report = checkFiles(opts.root, files, { checkAnchors: opts.checkAnchors });
  if (opts.json) io.log(JSON.stringify({ ...report, strict: opts.strict, ok: report.broken.length === 0 }, null, 2));
  else io.log(formatText(report, opts));
  return opts.strict && report.broken.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  process.exitCode = main();
}
