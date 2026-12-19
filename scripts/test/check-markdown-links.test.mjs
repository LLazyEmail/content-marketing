// Unit tests for scripts/check-markdown-links.mjs (zero-dependency, node:test).
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import {
  stripCodeFences,
  stripInlineCode,
  extractTargets,
  classifyTarget,
  findMarkdownFiles,
  checkFiles,
  headingSlugs,
  parseArgs,
} from '../check-markdown-links.mjs';

const SCRIPT = fileURLToPath(new URL('../check-markdown-links.mjs', import.meta.url));
const F = '\x60\x60\x60';

let tmp;
const dirs = {};

function makeTree(name, files) {
  const root = path.join(tmp, name);
  for (const [rel, content] of Object.entries(files)) {
    const p = path.join(root, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, content);
  }
  fs.mkdirSync(root, { recursive: true });
  dirs[name] = root;
  return root;
}

function run(args, cwd) {
  return spawnSync(process.execPath, [SCRIPT, ...args], { cwd, encoding: 'utf8' });
}

before(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'md-links-'));

  makeTree('valid', {
    'README.md': [
      '# Home',
      '[Guide](docs/guide.md) and [sibling](./docs/guide.md#setup)',
      '![Logo](assets/logo.png)',
      '<img src="assets/logo.png" width="300">',
      '[Parent](../valid/README.md)',
      '[Folder](docs/)',
      '[Spaced](assets/my%20image%20(1).png)',
      '[External](https://example.com/missing) [Http](http://example.com) [Mail](mailto:a@b.c)',
      '[Anchor](#home) [Proto](//cdn.example.com/x.png) [Root](/abs/path.md)',
      '[Bare](tinyletter.com)',
      '',
    ].join('\n'),
    'docs/guide.md': '# Guide\n\n## Setup\n\nBack to [home](../README.md).\n',
    'assets/logo.png': 'png',
    'assets/my image (1).png': 'png',
  });

  makeTree('broken', {
    'README.md': [
      '# Broken',
      '[Missing doc](docs/nope.md)',
      '![Missing image](img/missing.png)',
      '<img src="img/also-missing.jpg">',
      '[ok](docs/exists.md)',
      '[ref]: missing-ref.md',
      '',
    ].join('\n'),
    'docs/exists.md': 'exists\n',
  });

  makeTree('fences', {
    'README.md': [
      '# Fences',
      F + 'md',
      '[broken in fence](missing-a.md)',
      '![broken image in fence](missing-b.png)',
      F,
      '',
      '~~~',
      '[broken in tilde fence](missing-c.md)',
      '~~~',
      '',
      'Inline code: ' + '\x60[broken](missing-d.md)\x60' + ' is ignored.',
      F + 'js',
      F.slice(0, 3),
      '',
    ].join('\n'),
  });

  makeTree('anchors', {
    'README.md': '# Title Here\n\n## Sub *Section*!\n\n## Sub Section\n\n[a](#title-here) [b](#sub-section) [c](#sub-section-1) [d](#missing)\n[e](other.md#other-heading) [f](other.md#nope)\n',
    'other.md': '## Other heading\n',
  });
});

after(() => {
  fs.rmSync(tmp, { recursive: true, force: true });
});

describe('parsing helpers', () => {
  test('stripCodeFences blanks fenced blocks but keeps line count', () => {
    const lines = stripCodeFences(['a', F, 'b', F, 'c'].join('\n'));
    assert.deepEqual(lines, ['a', '', '', '', 'c']);
  });

  test('stripCodeFences handles unclosed fences and longer closing fences', () => {
    assert.deepEqual(stripCodeFences(['x', F, 'y', 'z'].join('\n')), ['x', '', '', '']);
    assert.deepEqual(stripCodeFences([F, 'y', F + '\x60', 'z'].join('\n')), ['', '', '', 'z']);
    // a tilde fence does not close a backtick fence
    assert.deepEqual(stripCodeFences([F, '~~~', 'y'].join('\n')), ['', '', '']);
  });

  test('stripInlineCode removes code spans', () => {
    const out = stripInlineCode('a \x60[x](y.md)\x60 b');
    assert.equal(out.includes('y.md'), false);
    assert.equal(out.length, 'a \x60[x](y.md)\x60 b'.length);
  });

  test('extractTargets finds links, images, reference definitions and HTML attributes', () => {
    const t = extractTargets('![img](a.png) [l](b.md) <img src="c.jpg"> <a href=\'d.md\'>x</a>');
    assert.deepEqual(t.map((x) => [x.target, x.kind]), [['a.png', 'image'], ['b.md', 'link'], ['c.jpg', 'image'], ['d.md', 'link']]);
    assert.deepEqual(extractTargets('[id]: docs/e.md "Title"').map((x) => x.target), ['docs/e.md']);
  });

  test('extractTargets keeps balanced parentheses and angle-bracket destinations', () => {
    assert.deepEqual(extractTargets('[x](img/a%20(1).jpg)').map((x) => x.target), ['img/a%20(1).jpg']);
    assert.deepEqual(extractTargets('[x](<my file.md>)').map((x) => x.target), ['my file.md']);
    assert.deepEqual(extractTargets('[x](a.md "Title")').map((x) => x.target), ['a.md']);
  });

  test('classifyTarget separates external, anchors and relative targets', () => {
    assert.equal(classifyTarget('https://example.com').type, 'skip');
    assert.equal(classifyTarget('http://example.com').type, 'skip');
    assert.equal(classifyTarget('mailto:a@b.c').type, 'skip');
    assert.equal(classifyTarget('//cdn.example.com/a.png').type, 'skip');
    assert.equal(classifyTarget('/root.md').type, 'skip');
    assert.equal(classifyTarget('').type, 'skip');
    assert.equal(classifyTarget('#section').type, 'anchor');
    assert.equal(classifyTarget('tinyletter.com').type, 'external');
    assert.equal(classifyTarget('www.aweber.com').type, 'external');
    const rel = classifyTarget('docs/my%20file.md#part');
    assert.equal(rel.type, 'relative');
    assert.equal(rel.path, 'docs/my file.md');
    assert.equal(rel.fragment, 'part');
    assert.equal(classifyTarget('README.md').type, 'relative');
  });

  test('headingSlugs follows GitHub-style slugs with duplicate suffixes', () => {
    const s = headingSlugs('# Title Here\n## Sub *Section*!\n## Sub Section\n' + F + '\n# Not a heading\n' + F + '\n');
    assert.ok(s.has('title-here'));
    assert.ok(s.has('sub-section'));
    assert.ok(s.has('sub-section-1'));
    assert.equal(s.has('not-a-heading'), false);
  });

  test('parseArgs reads flags and paths', () => {
    const o = parseArgs(['--strict', '--json', '--check-anchors', 'docs']);
    assert.equal(o.strict, true);
    assert.equal(o.json, true);
    assert.equal(o.checkAnchors, true);
    assert.deepEqual(o.paths, ['docs']);
    assert.throws(() => parseArgs(['--bogus']), /Unknown option/);
  });
});

describe('checking files', () => {
  test('findMarkdownFiles finds .md files recursively and skips .git', () => {
    const root = dirs.valid;
    fs.mkdirSync(path.join(root, '.git'), { recursive: true });
    fs.writeFileSync(path.join(root, '.git', 'hidden.md'), '[x](missing.md)');
    const files = findMarkdownFiles(root).map((f) => path.relative(root, f));
    assert.deepEqual(files.sort(), ['README.md', path.join('docs', 'guide.md')]);
    fs.rmSync(path.join(root, '.git'), { recursive: true, force: true });
  });

  test('findMarkdownFiles accepts a subdirectory or single file path', () => {
    assert.equal(findMarkdownFiles(dirs.valid, ['docs']).length, 1);
    assert.equal(findMarkdownFiles(dirs.valid, ['README.md']).length, 1);
  });

  test('valid relative links, images, HTML src, encoded spaces and folders pass', () => {
    const r = checkFiles(dirs.valid, findMarkdownFiles(dirs.valid));
    assert.deepEqual(r.broken, []);
    assert.equal(r.filesScanned, 2);
    assert.ok(r.linksChecked >= 7, 'checked ' + r.linksChecked);
    assert.deepEqual(r.external.map((e) => e.target), ['tinyletter.com']);
  });

  test('broken links, images, HTML images and reference definitions are reported', () => {
    const r = checkFiles(dirs.broken, findMarkdownFiles(dirs.broken));
    assert.deepEqual(r.broken.map((b) => [b.line, b.target, b.kind]), [
      [2, 'docs/nope.md', 'link'],
      [3, 'img/missing.png', 'image'],
      [4, 'img/also-missing.jpg', 'image'],
      [6, 'missing-ref.md', 'link'],
    ]);
    assert.ok(r.broken.every((b) => b.file === 'README.md' && b.reason === 'missing target'));
  });

  test('links inside code fences, tilde fences and inline code are ignored', () => {
    const r = checkFiles(dirs.fences, findMarkdownFiles(dirs.fences));
    assert.deepEqual(r.broken, []);
    assert.equal(r.linksChecked, 0);
  });

  test('same-file anchors are skipped by default and checked with checkAnchors', () => {
    const files = findMarkdownFiles(dirs.anchors);
    assert.deepEqual(checkFiles(dirs.anchors, files).broken, []);
    const r = checkFiles(dirs.anchors, files, { checkAnchors: true });
    assert.deepEqual(r.broken.map((b) => [b.target, b.reason]), [['#missing', 'missing anchor'], ['other.md#nope', 'missing anchor']]);
  });
});

describe('CLI', () => {
  test('report mode prints broken links and exits 0', () => {
    const r = run(['--root', dirs.broken]);
    assert.equal(r.status, 0);
    assert.match(r.stdout, /README\.md:2: broken link -> docs\/nope\.md/);
    assert.match(r.stdout, /README\.md:3: broken image -> img\/missing\.png/);
    assert.match(r.stdout, /Broken: 4 in 1 files/);
    assert.match(r.stdout, /Report mode: exiting 0/);
  });

  test('--strict exits 1 when broken links are found', () => {
    const r = run(['--root', dirs.broken, '--strict']);
    assert.equal(r.status, 1);
    assert.match(r.stdout, /Broken: 4/);
  });

  test('--strict exits 0 when all links resolve', () => {
    const r = run(['--root', dirs.valid, '--strict']);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /Broken: 0/);
    assert.match(r.stdout, /Skipped 1 bare-domain/);
  });

  test('--json prints a machine-readable report', () => {
    const r = run(['--root', dirs.broken, '--json']);
    assert.equal(r.status, 0);
    const j = JSON.parse(r.stdout);
    assert.equal(j.filesScanned, 2);
    assert.equal(j.broken.length, 4);
    assert.equal(j.ok, false);
    assert.equal(j.strict, false);
    assert.deepEqual(j.external, []);
    assert.equal(j.broken[0].file, 'README.md');
  });

  test('--json with --strict still exits 1 on broken links', () => {
    const r = run(['--root', dirs.broken, '--json', '--strict']);
    assert.equal(r.status, 1);
    assert.equal(JSON.parse(r.stdout).strict, true);
  });

  test('positional paths limit the scan', () => {
    const r = run(['--root', dirs.broken, '--json', 'docs']);
    assert.equal(JSON.parse(r.stdout).filesScanned, 1);
    assert.equal(JSON.parse(r.stdout).broken.length, 0);
  });

  test('--check-anchors reports missing anchors', () => {
    const r = run(['--root', dirs.anchors, '--json', '--check-anchors', '--strict']);
    assert.equal(r.status, 1);
    assert.equal(JSON.parse(r.stdout).broken.length, 2);
  });

  test('--help exits 0 and unknown options exit 2', () => {
    const h = run(['--help']);
    assert.equal(h.status, 0);
    assert.match(h.stdout, /--strict/);
    const bad = run(['--nope']);
    assert.equal(bad.status, 2);
    assert.match(bad.stderr, /Unknown option/);
  });
});
