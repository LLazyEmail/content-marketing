# scripts/

Helper scripts for `LLazyEmail/content-marketing`. Everything here is
zero-dependency Node.js (ESM) and runs on Node 20+ with no `npm install`.

## `check-markdown-links.mjs`

Checks relative links and relative image paths in Markdown files and reports the
ones whose target does not exist on disk. Useful because this repository is
mostly Markdown, and moved or renamed folders silently break links between
posts, previews and indexes.

What it scans:

- Inline Markdown links `[text](path)` and images `![alt](path)`, including
  destinations with balanced parentheses (e.g. `IMG_… (1).jpg`) and
  `<angle-bracket>` destinations.
- Reference definitions `[id]: path`.
- HTML `src` and `href` attributes (e.g. `<img src="images/photo.jpg">` in
  LinkedIn preview `README.md` files).

What it ignores:

- Fenced code blocks (``` and `~~~`) and inline code spans.
- External links: anything with a URI scheme (`https:`, `http:`, `mailto:`, …),
  protocol-relative `//host/…` links, and root-relative `/path` links.
- Same-file anchors (`#section`), unless `--check-anchors` is passed.
- Bare domains without a scheme, e.g. `[TinyLetter](tinyletter.com)`. These are
  external links written without `https://`; they are listed separately in the
  summary and never counted as broken.

Percent-encoded paths (`%20`) are decoded before checking, and a link to a
folder counts as valid when the folder exists. `.git` and `node_modules` are
skipped.

### Usage

```bash
# Report mode (default): prints broken links and a summary, always exits 0
node scripts/check-markdown-links.mjs

# Strict mode: same output, exits 1 if any broken link is found
node scripts/check-markdown-links.mjs --strict

# Machine-readable report
node scripts/check-markdown-links.mjs --json

# Also verify #fragments against headings (GitHub-style slugs)
node scripts/check-markdown-links.mjs --check-anchors

# Limit the scan to specific files or folders
node scripts/check-markdown-links.mjs LI/December articles

# Scan another checkout
node scripts/check-markdown-links.mjs --root /path/to/checkout

node scripts/check-markdown-links.mjs --help
```

Exit codes: `0` success (also in report mode when links are broken), `1` broken
links found with `--strict`, `2` unknown option.

Example output on current `main`:

```text
Scanned 320 Markdown files, checked 355 relative links.
Broken: 44 in 11 files
Skipped 8 bare-domain links without a scheme (treated as external):
```

### CI

`.github/workflows/script-tests.yml` runs on pull requests and pushes to
`main`:

1. `node --test scripts/test/*.test.mjs` — unit tests; any failure fails CI.
2. `node scripts/check-markdown-links.mjs` — link check in **report mode**, so it
   prints the broken-link summary in the job log without failing the build.

Report mode is intentional: `main` currently has broken relative image links
that pull request #215 fixes. Once #215 is merged, switch the link-check step to
strict mode so new broken links fail CI:

```yaml
      - name: Check relative Markdown links
        run: node scripts/check-markdown-links.mjs --strict
```

Verify locally before flipping: `node scripts/check-markdown-links.mjs --strict`
should exit 0 (it does on the #215 branch).

## Tests

```bash
node --test scripts/test/*.test.mjs
```

`scripts/test/check-markdown-links.test.mjs` uses the built-in `node:test` runner
and temporary directories. It covers valid links, broken links and images, HTML
and reference links, code-fence and inline-code ignoring, anchors, bare domains,
`--strict`, `--json`, path filters and exit codes.

`scripts/test/repo-series.test.mjs` enforces the structure of
`articles/repo-series/`: paired article and sources files, front matter,
heading order, non-empty sections, closed code fences, Markdown tables, and valid
links and anchors. Unlike the repository-wide report above, a broken link in this
series fails the test suite. New articles in that folder are picked up
automatically.
