// Contract tests for the "how it works" article series and its source notes.
// The series index (articles/repo-series/README.md) is editorial and is checked
// for links, code fences and merge conflicts only; its structure differs from
// the articles themselves.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkFiles,
  classifyTarget,
  extractTargets,
  stripCodeFences,
  stripInlineCode,
} from '../check-markdown-links.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const seriesDir = path.join(root, 'articles', 'repo-series');
const TICK = '\x60';

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(full);
      return entry.isFile() && entry.name.endsWith('.md') ? [full] : [];
    });
}

const allDocs = walk(seriesDir).map((file) => {
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(text);
  const body = match ? text.slice(match[0].length) : text;
  const offset = match ? text.slice(0, match[0].length).split('\n').length - 1 : 0;
  return { file, name: path.relative(root, file).split(path.sep).join('/'), text, front: match?.[1] ?? null, body, offset };
});
const index = path.join(seriesDir, 'README.md');
const docs = allDocs.filter((d) => d.file !== index);
const sources = docs.filter((d) => d.file.endsWith('-sources.md'));
const articles = docs.filter((d) => !d.file.endsWith('-sources.md'));

function checkAll(items, check) {
  assert.ok(items.length > 0, 'no documents found');
  const errors = [];
  for (const doc of items) {
    for (const error of check(doc)) errors.push(doc.name + ': ' + error);
  }
  assert.deepEqual(errors, []);
}

function unquote(value) {
  const v = value.trim();
  const double = /^"((?:[^"\\]|\\.)*)"(?:\s+#.*)?$/.exec(v);
  if (double) return double[1];
  const single = /^'((?:[^']|'')*)'(?:\s+#.*)?$/.exec(v);
  if (single) return single[1].replace(/''/g, "'");
  return v.replace(/\s+#.*$/, '').trim();
}

function parseFrontMatter(front) {
  const fields = {};
  const errors = [];
  if (front === null) return { fields, errors: ['missing or unclosed front matter'] };
  const lines = front.split('\n');
  lines.forEach((line, i) => {
    const m = /^([A-Za-z][\w-]*):(?:\s+(.*)|$)/.exec(line);
    if (!m) return;
    const key = m[1];
    if (Object.hasOwn(fields, key)) errors.push('duplicate front matter field ' + key);
    let value = m[2] ?? '';
    if (!value.trim()) {
      const list = [];
      for (let j = i + 1; j < lines.length && /^\s*-\s+/.test(lines[j]); j++) {
        list.push(lines[j].replace(/^\s*-\s+/, '').trim());
      }
      if (list.length) value = '[' + list.join(', ') + ']';
    }
    fields[key] = unquote(value);
  });
  return { fields, errors };
}

function fenceErrors(body) {
  const errors = [];
  let open = null;
  body.split('\n').forEach((line, i) => {
    const m = /^ {0,3}(\x60{3,}|~{3,})(.*)$/.exec(line);
    if (!m) return;
    if (open) {
      if (m[1][0] === open.char && m[1].length >= open.length && m[2].trim() === '') open = null;
    } else if (!(m[1][0] === TICK && m[2].includes(TICK))) {
      open = { char: m[1][0], length: m[1].length, line: i + 1 };
    }
  });
  if (open) errors.push('unclosed code fence starting on body line ' + open.line);
  return errors;
}

function structureErrors(body) {
  const errors = [];
  const original = body.split('\n');
  const visible = stripCodeFences(body);
  const headings = [];
  visible.forEach((line, i) => {
    const m = /^ {0,3}(#{1,6})\s+(.*?)\s*$/.exec(line);
    if (m) headings.push({ i, level: m[1].length, title: m[2] });
    else if (/^ {0,3}#{1,6}\s*$/.test(line)) errors.push('heading without a title');
  });

  const top = headings.filter((h) => h.level === 1);
  if (top.length !== 1) errors.push('expected one top-level heading, found ' + top.length);
  if (headings.length && headings[0].level !== 1) errors.push('first heading is not top-level');
  if (headings.length) {
    const before = original.slice(0, headings[0].i).filter((l) => l.trim());
    if (before.length) errors.push('content appears before the top-level heading');
  }

  headings.forEach((h, k) => {
    const previous = headings[k - 1];
    const next = headings[k + 1];
    if (previous && h.level > previous.level + 1) {
      errors.push('heading "' + h.title + '" jumps from H' + previous.level + ' to H' + h.level);
    }
    const end = next ? next.i : original.length;
    // Use original lines so a section containing only a code example counts as content.
    const hasContent = original.slice(h.i + 1, end).some((line, j) => {
      if (!line.trim()) return false;
      const visibleLine = visible[h.i + 1 + j];
      if (/^ {0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/.test(visibleLine)) return false;
      if (/^ {0,3}(?:\x60{3,}|~{3,})/.test(line) && visibleLine === '') return false;
      return true;
    });
    const isParent = next && next.level > h.level;
    if (!hasContent && !isParent) errors.push('empty section "' + h.title + '"');
  });
  return errors;
}

function proseLines(doc) {
  return stripCodeFences(doc.body).map((line) =>
    stripInlineCode(line).replace(/<!--.*?-->/g, ''));
}

function linkErrors(doc) {
  const errors = [];
  proseLines(doc).forEach((line, i) => {
    const where = 'line ' + (doc.offset + i + 1) + ': ';
    for (const { target } of extractTargets(line)) {
      if (!target.trim()) {
        errors.push(where + 'empty link destination');
        continue;
      }
      if (/^https?:/i.test(target)) {
        try {
          const url = new URL(target);
          if (!/^https?:\/\//i.test(target) || !url.hostname) throw new Error('invalid');
          if (url.username || url.password) errors.push(where + 'link contains embedded credentials');
        } catch {
          errors.push(where + 'invalid web URL');
        }
      } else if (/^(?:javascript|vbscript|data|file):/i.test(target)) {
        errors.push(where + 'unsupported link scheme');
      }
      const c = classifyTarget(target);
      if (c.type === 'relative') {
        const resolved = path.resolve(path.dirname(doc.file), c.path);
        const relative = path.relative(root, resolved);
        if (relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
          errors.push(where + 'relative link leaves the repository: ' + target);
        }
      }
    }
    // An inline Markdown destination that never closes is otherwise silently ignored.
    const start = /!?\[(?:[^\]\\]|\\.)*\]\(/g;
    let m;
    while ((m = start.exec(line))) {
      let depth = 1;
      let closed = false;
      for (let j = start.lastIndex; j < line.length; j++) {
        if (line[j] === '\\') { j++; continue; }
        if (line[j] === '(') depth++;
        if (line[j] === ')' && --depth === 0) { closed = true; break; }
      }
      if (!closed) errors.push(where + 'unclosed inline link');
    }
  });
  return errors;
}

function normalizeLabel(label) {
  return label.trim().replace(/\s+/g, ' ').toLowerCase();
}

function referenceErrors(doc) {
  const errors = [];
  const lines = proseLines(doc);
  const definitions = new Set();
  for (const line of lines) {
    const m = /^ {0,3}\[([^\]^][^\]]*)\]:/.exec(line);
    if (!m) continue;
    const label = normalizeLabel(m[1]);
    if (definitions.has(label)) errors.push('duplicate link reference definition: ' + label);
    definitions.add(label);
  }
  lines.forEach((line, i) => {
    if (/^ {0,3}\[([^\]^][^\]]*)\]:/.test(line)) return;
    for (const m of line.matchAll(/\[([^\]\n]+)\]\[([^\]\n]*)\]/g)) {
      const label = normalizeLabel(m[2] || m[1]);
      if (!definitions.has(label)) {
        errors.push('line ' + (doc.offset + i + 1) + ': undefined link reference: ' + label);
      }
    }
  });
  return errors;
}

function tableCells(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells = [];
  let cell = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && i + 1 < s.length) {
      cell += s[i] + s[++i];
    } else if (s[i] === '|') {
      cells.push(cell.trim());
      cell = '';
    } else {
      cell += s[i];
    }
  }
  cells.push(cell.trim());
  return cells;
}

function tableErrors(doc) {
  const errors = [];
  const lines = stripCodeFences(doc.body);
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].includes('|') || !lines[i - 1].includes('|')) continue;
    const separator = tableCells(lines[i]);
    if (!separator.every((cell) => /^:?-{1,}:?$/.test(cell))) continue;
    const width = tableCells(lines[i - 1]).length;
    if (separator.length !== width) {
      errors.push('line ' + (doc.offset + i + 1) + ': table separator has ' + separator.length + ' columns, expected ' + width);
    }
    for (let j = i + 1; j < lines.length && lines[j].trim() && lines[j].includes('|'); j++) {
      const actual = tableCells(lines[j]).length;
      if (actual !== width) {
        errors.push('line ' + (doc.offset + j + 1) + ': table row has ' + actual + ' columns, expected ' + width);
      }
    }
  }
  return errors;
}

test('every repo-series article has a matching sources file', () => {
  checkAll(articles, (doc) => {
    const source = doc.file.replace(/\.md$/, '-sources.md');
    return fs.existsSync(source) && fs.readFileSync(source, 'utf8').trim()
      ? [] : ['missing or empty companion sources file'];
  });
  checkAll(sources, (doc) => {
    const article = doc.file.replace(/-sources\.md$/, '.md');
    return fs.existsSync(article) ? [] : ['sources file has no matching article'];
  });
});

test('repo-series articles have complete, unique front matter', () => {
  const statuses = new Set(['idea', 'draft', 'ready', 'submitted', 'published', 'scheduled', 'on-hold', 'rejected']);
  const repos = new Map();
  checkAll(articles, (doc) => {
    const { fields, errors } = parseFrontMatter(doc.front);
    for (const key of ['title', 'series', 'repo', 'tags']) {
      if (!fields[key]) errors.push('missing front matter field ' + key);
    }
    if (fields.repo) {
      try {
        const url = new URL(fields.repo);
        if (url.protocol !== 'https:' || url.hostname !== 'github.com' ||
            !/^\/[^/]+\/[^/]+\/?$/.test(url.pathname)) throw new Error('invalid');
      } catch {
        errors.push('repo must be an HTTPS GitHub repository URL');
      }
      const key = fields.repo.toLowerCase().replace(/\/$/, '');
      if (repos.has(key)) errors.push('duplicate repository, also described by ' + repos.get(key));
      repos.set(key, doc.name);
    }
    if (fields.tags) {
      const m = /^\[(.*)\]$/.exec(fields.tags);
      if (!m || !m[1].trim() || m[1].split(',').some((tag) => !unquote(tag))) {
        errors.push('tags must be a non-empty list');
      }
    }
    if (Object.hasOwn(fields, 'status') && !statuses.has(fields.status)) {
      errors.push('unknown publication status: ' + fields.status);
    }
    return errors;
  });
});

test('repo-series headings match article titles', () => {
  const normalize = (s = '') => s.split(TICK).join('').replace(/\s+/g, ' ').trim();
  checkAll(articles, (doc) => {
    const { fields } = parseFrontMatter(doc.front);
    const h1 = stripCodeFences(doc.body).find((line) => /^#\s+/.test(line));
    const title = h1?.replace(/^#\s+/, '').trim();
    return normalize(title) === normalize(fields.title) ? [] : ['top-level heading differs from front matter title'];
  });
});

test('repo-series documents have ordered headings and non-empty sections', () => {
  checkAll(docs, (doc) => structureErrors(doc.body));
  checkAll(articles, (doc) =>
    stripCodeFences(doc.body).some((line) => /^##\s+\S/.test(line)) ? [] : ['article has no sections']);
});

test('repo-series code fences are closed', () => {
  checkAll(allDocs, (doc) => fenceErrors(doc.body));
});

test('repo-series relative links, images and anchors resolve', () => {
  assert.ok(allDocs.length > 0);
  const report = checkFiles(root, allDocs.map((d) => d.file), { checkAnchors: true });
  assert.deepEqual(report.broken, []);
});

test('repo-series Markdown links have valid destinations', () => {
  checkAll(allDocs, linkErrors);
});

test('repo-series reference-style links are defined', () => {
  checkAll(allDocs, referenceErrors);
});

test('every sources file links back to its article and cites sources', () => {
  checkAll(sources, (doc) => {
    const article = doc.file.replace(/-sources\.md$/, '.md');
    const targets = proseLines(doc).flatMap((line) => extractTargets(line).map((t) => t.target));
    const linked = targets.some((target) => {
      const c = classifyTarget(target);
      return c.type === 'relative' && path.resolve(path.dirname(doc.file), c.path) === article;
    });
    const errors = [];
    if (!linked) errors.push('does not link to its article');
    if (!/https?:\/\/[^\s<>]+/.test(doc.body)) errors.push('does not cite any web source');
    return errors;
  });
});

test('repo-series tables have consistent column counts', () => {
  checkAll(docs, tableErrors);
});

test('repo-series documents contain no unresolved merge conflicts', () => {
  checkAll(allDocs, (doc) =>
    doc.text.split('\n').flatMap((line, i) =>
      /^(?:<{7}|\|{7}|>{7})(?: |$)/.test(line) ? ['line ' + (i + 1) + ': merge conflict marker'] : []));
});

function fixture(body) {
  return { file: path.join(seriesDir, 'fixture.md'), name: 'fixture.md', body, offset: 0 };
}

test('structure checks detect skipped headings, empty sections and unclosed fences', () => {
  assert.deepEqual(structureErrors('# Title\n\n## Part\n\n### Child\n\nText\n'), []);
  assert.ok(structureErrors('# Title\n\n### Skipped\n\nText\n').some((e) => e.includes('jumps')));
  assert.ok(structureErrors('# Title\n\n## Empty\n\n## Full\n\nText\n').some((e) => e.includes('empty section "Empty"')));
  assert.ok(structureErrors('# Title\n\n## Last\n').some((e) => e.includes('empty section "Last"')));
  const fence = TICK.repeat(3);
  assert.deepEqual(structureErrors('# Title\n\n' + fence + 'sh\n# not a heading\n' + fence + '\n'), []);
  assert.equal(fenceErrors('# Title\n' + fence + 'sh\ncode').length, 1);
  assert.deepEqual(fenceErrors('~~~~\n' + fence + '\n~~~~\n'), []);
});

test('link and table checks detect malformed Markdown', () => {
  assert.deepEqual(linkErrors(fixture('# Title\n\n[ok](https://example.com/a_(b)) [local](./dot-github.md)')), []);
  assert.ok(linkErrors(fixture('[empty]()')).some((e) => e.includes('empty link')));
  assert.ok(linkErrors(fixture('[bad](https://)')).some((e) => e.includes('invalid web URL')));
  assert.ok(linkErrors(fixture('[bad](javascript:alert)')).some((e) => e.includes('unsupported link scheme')));
  assert.ok(linkErrors(fixture('[outside](../../../outside.md)')).some((e) => e.includes('leaves the repository')));
  assert.ok(linkErrors(fixture('[broken](https://example.com')).some((e) => e.includes('unclosed inline link')));
  assert.deepEqual(linkErrors(fixture(TICK + '[ignored]()' + TICK)), []);
  assert.deepEqual(referenceErrors(fixture('[one][ref]\n\n[ref]: https://example.com')), []);
  assert.equal(referenceErrors(fixture('[one][missing]')).length, 1);

  const table = '| A | B |\n| --- | --- |\n| a \\| b | c |\n';
  assert.deepEqual(tableErrors(fixture(table)), []);
  assert.equal(tableErrors(fixture(table + '| extra |\n')).length, 1);
});
