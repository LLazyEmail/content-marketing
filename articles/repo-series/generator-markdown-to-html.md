---
title: "One Function, One Pipeline: How generator-markdown-to-html Turns Markdown Into HTML"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [markdown, unified, remark, typescript, npm]
series: repo-series
repo: https://github.com/LLazyEmail/generator-markdown-to-html
---

# One Function, One Pipeline: How generator-markdown-to-html Turns Markdown Into HTML

*Part of a series on the repositories behind LLazyEmail. The [markdown-regex article](./markdown-regex.md) covered the patterns we use to pick Markdown apart, and the [markdown-to-email article](./markdown-to-email.md) covered the engine that turns Markdown into responsive email HTML. This one is about the smallest piece of that Markdown path: a library with one exported function that converts Markdown to plain HTML with unified, remark and rehype.*

---

## The hook: a name that promises more than the code does

When I opened [generator-markdown-to-html](https://github.com/LLazyEmail/generator-markdown-to-html) to write this article, I expected a scaffolder. The `generator-` prefix is the naming convention Yeoman uses, and a scaffolder would have a `generators/` folder, prompts, and templates that write a new project to disk. None of that is here. The repository has 19 tracked files, and the whole implementation is one file, `src/index.ts`, 104 lines long. It exports one async function:

```ts
import { markdownToHtml } from 'generator-markdown-to-html';

const html = await markdownToHtml('# Hello, *world*!');
// <h1>Hello, <em>world</em>!</h1>
```

The name is historical. The organization docs still list the repository as the "Generator Module" and put it in the "Markdown path" next to `markdown-to-email` and `markdown-regex`. What it generates is HTML, not projects. That is worth saying up front, because everything else in this article follows from it: this is a small, pure conversion library, and most of the interesting engineering is in how it is packaged, tested and verified rather than in how much code it has.

This article walks through where the library came from, how the conversion pipeline works step by step, how the build ships one bundle to both ESM and CommonJS consumers, what the tests and CI check, and what is waiting in the open pull requests. Every number below was measured on `master` at `953f907` (18 November 2026) on 29 December 2026.

---

## What it is, and why it exists

`generator-markdown-to-html` converts a Markdown string to an HTML string using the [unified](https://unifiedjs.com) ecosystem: remark for Markdown, rehype for HTML. GitHub Flavored Markdown (GFM) is on by default. The README describes it in one sentence: "Convert Markdown to HTML using the unified ecosystem (remark + rehype). GitHub Flavored Markdown is enabled by default."

In the LLazyEmail map, the [`.github` profile README](https://github.com/LLazyEmail/.github/blob/main/profile/README.md) groups it under "Markdown path" with `markdown-to-email` and `markdown-regex`, and [`.github/docs/repositories.md`](https://github.com/LLazyEmail/.github/blob/main/docs/repositories.md) describes it as "Markdown → HTML via unified/remark/rehype (GFM by default)". The [documentation repo's modules index](https://github.com/LLazyEmail/documentation/blob/main/docs/modules-index.md) calls it "Generator Module" and, less helpfully, gives its description as "FIXED".

Why keep a separate converter when `markdown-to-email` already turns Markdown into HTML? Because the two solve different problems. Email HTML needs tables, inline styles and client quirks. This package produces plain, semantic HTML: `<h1>`, `<p>`, `<table>`, `<a>`. It is the right tool when you want the Markdown rendered as a browser would show it, with no email-specific markup, and when you want to plug in your own remark or rehype plugins. It is also deliberately small: no CLI, no file access, no configuration file. You call a function and get a string back.

One honest caveat about its place in the ecosystem: the draft next-cycle plan in [#55](https://github.com/LLazyEmail/generator-markdown-to-html/pull/55) notes that a GitHub code search finds the package name only in this repository and in organization documentation indexes. No other LLazyEmail repository depends on it today. It is a standalone building block, not a link in a running pipeline.

---

## A short history

The repository was created on 30 November 2021 by Vadim, who is still listed as the author in `package.json`. The first commits that evening set up the skeleton: `init`, `.gitignore`, `move deps`, `move code`, a start script, a VS Code debug launcher, `dependabot.yml`, `renovate.json`, and a README. Pull request [#1](https://github.com/LLazyEmail/generator-markdown-to-html/pull/1), "Configure Renovate", was merged the same day.

The code that arrived in "move code" was not a library. `src/index.js` was a script: it read `./src/source.md` from disk with `readFileSync`, built a unified processor, ran a couple of demo plugins (one that logged every node type, one that prefixed heading text with "Breaking "), and printed the resulting `VFile` to the console. A commented-out block showed how to pipe `process.stdin` through `unified-stream`. Next to it sat `src/workingExampleWithCustomPluginRemark.js`, a second demo that added `target`, `rel` and `class` to links. The README from that period was a title followed by a list of my HackerNoon articles.

Then almost nothing happened for years. The only commit between December 2021 and September 2026 is a README update on 15 May 2022. On 16 September 2026, Renovate's long-pending major upgrades were merged in one go: unified 11 ([#6](https://github.com/LLazyEmail/generator-markdown-to-html/pull/6)), rehype-stringify 10 ([#11](https://github.com/LLazyEmail/generator-markdown-to-html/pull/11)), unist-util-visit 5 ([#3](https://github.com/LLazyEmail/generator-markdown-to-html/pull/3)), remark ([#18](https://github.com/LLazyEmail/generator-markdown-to-html/pull/18)), unified-stream 3 ([#9](https://github.com/LLazyEmail/generator-markdown-to-html/pull/9)), and a Renovate config migration ([#19](https://github.com/LLazyEmail/generator-markdown-to-html/pull/19)).

The real transformation came in October and November 2026:

| Date (2026) | Change |
| --- | --- |
| 11 Oct | [#20](https://github.com/LLazyEmail/generator-markdown-to-html/pull/20) migrates to TypeScript, tsup and Vitest; `src/index.js` becomes `src/index.ts`; version becomes `1.1.0` |
| 11 Oct | `264135d` adds the first GitHub Actions CI workflow |
| 17–18 Oct | [#27](https://github.com/LLazyEmail/generator-markdown-to-html/pull/27) exports the `markdownToHtml` API, fixes the CI typecheck, and moves the demo scripts into `examples/` |
| 4 Nov | [#28](https://github.com/LLazyEmail/generator-markdown-to-html/pull/28) prepares the package for npm: `LICENSE`, `publish.yml`, `scripts/smoke-test.sh`, publint and attw jobs |
| 4 Nov | [#37](https://github.com/LLazyEmail/generator-markdown-to-html/pull/37) moves the bundled unified packages to `devDependencies` |
| 4 Nov | [#38](https://github.com/LLazyEmail/generator-markdown-to-html/pull/38) makes Dependabot ignore `typescript >=6.1.0` |
| 4–6 Nov | [#40](https://github.com/LLazyEmail/generator-markdown-to-html/pull/40) adds `remarkPlugins` and `rehypePlugins` options |
| 7 Nov | [#41](https://github.com/LLazyEmail/generator-markdown-to-html/pull/41) adds tests for images, code blocks, lists and task lists |
| 18 Nov | [#43](https://github.com/LLazyEmail/generator-markdown-to-html/pull/43), an ESLint bump, is the last commit on `master` (`953f907`) |

In five weeks the repository went from a 2021 demo script to a typed, dual-format package with CI that checks the published tarball on four Node versions. `master` now has 68 commits.

---

## Architecture

There is one module and one pipeline. `markdownToHtml(markdown, options)` builds a fresh unified processor for every call, runs the Markdown through it, and returns the HTML as a string.

```mermaid
flowchart LR
  IN["Markdown string"] --> P["remark-parse<br/>Markdown → mdast"]
  P --> G{"gfm?<br/>(default true)"}
  G -->|yes| GFM["remark-gfm<br/>tables, strikethrough,<br/>task lists, autolinks"]
  G -->|no| LA
  GFM --> LA{"linkAttributes<br/>non-empty?"}
  LA -->|yes| LAP["remarkLinkAttributes<br/>visit 'link' nodes,<br/>merge into data.hProperties"]
  LA -->|no| RP
  LAP --> RP["remarkPlugins<br/>(caller-supplied)"]
  RP --> RR["remark-rehype<br/>mdast → hast<br/>(raw HTML dropped)"]
  RR --> HP["rehypePlugins<br/>(caller-supplied)"]
  HP --> S["rehype-stringify<br/>hast → HTML"]
  S --> OUT["HTML string"]
```

The order matters, and it is fixed in the source:

1. **`remarkParse`** turns the Markdown text into an mdast tree (the Markdown syntax tree).
2. **`remarkGfm`** is added only if `gfm` is true, which is the default. It adds tables, strikethrough, task lists, autolink literals and footnotes.
3. **`remarkLinkAttributes`** is added only if `linkAttributes` is set and has at least one key. It is a small plugin defined in the same file.
4. **`remarkPlugins`** from the caller run next, still on the mdast tree.
5. **`remarkRehype`** converts mdast to hast (the HTML syntax tree). By default it drops raw HTML embedded in the Markdown.
6. **`rehypePlugins`** from the caller run on the hast tree.
7. **`rehypeStringify`** serializes hast to an HTML string, and `String(file)` returns it.

### The options

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `gfm` | `boolean` | `true` | Enables `remark-gfm` |
| `linkAttributes` | `Record<string, unknown>` | none | Attributes merged into every rendered link |
| `remarkPlugins` | array of plugins or `[plugin, options]` tuples | none | Extra remark plugins, after the built-in ones |
| `rehypePlugins` | array of plugins or `[plugin, options]` tuples | none | Extra rehype plugins, after `remark-rehype` and before stringify |

The README options table lists only `gfm` and `linkAttributes`. The two plugin options exist in `src/index.ts`, in the type declarations and in the tests, but not in that table. Draft PR [#50](https://github.com/LLazyEmail/generator-markdown-to-html/pull/50) points this out in its `AGENTS.md`, and the unopened branch `docs/sanitization-notes` adds the missing rows.

### How link attributes reach the HTML

The link plugin is the only custom transform in the package:

```ts
const remarkLinkAttributes = (attributes: Record<string, unknown>) => {
  return (tree: any) => {
    visit(tree, 'link', (node: any) => {
      const data = node.data || (node.data = {});
      data.hProperties = { ...(data.hProperties || {}), ...attributes };
    });
  };
};
```

It does not touch HTML directly. It writes into `data.hProperties` on each mdast `link` node, and `remark-rehype` copies those properties onto the `<a>` element it creates. Existing properties are kept and the new ones are spread on top, so `linkAttributes` can override a `title` that came from the Markdown. Because the attributes use hast property names, a CSS class is `className`, not `class`, as the README explains. (In my own check, passing `class: 'x'` also produced `class="x"`, but `className` is the documented and portable form.)

I ran the built package against a set of inputs to see exactly what comes out:

| Input | Options | Output |
| --- | --- | --- |
| `[docs](https://example.com)` | `linkAttributes: { target: '_blank', rel: 'noopener', className: 'external' }` | `<p><a href="https://example.com" target="_blank" rel="noopener" class="external">docs</a></p>` |
| `Visit https://example.com` | `linkAttributes: { rel: 'nofollow' }` | `<p>Visit <a href="https://example.com" rel="nofollow">https://example.com</a></p>` |
| `[docs][ref]` + `[ref]: https://example.com "T"` | `linkAttributes: { target: '_blank' }` | `<p><a href="https://example.com" title="T">docs</a></p>` |
| `\| a \| b \|` table | default | `<table>…</table>` |
| same table | `gfm: false` | a paragraph containing the literal pipes, not a table |
| `Hello <b>bold</b> <script>alert(1)</script>` | default | `<p>Hello bold alert(1)</p>` |
| `[x](javascript:alert(1))` | default | `<p><a href="javascript:alert(1)">x</a></p>` |
| `` (empty string) | default | `` (empty string) |

Two things in this table deserve attention. The reference-style link row is a bug, covered in the next section. The raw HTML and `javascript:` rows are the security note from the README: raw HTML in the Markdown is dropped, but URLs are not sanitized, so a `javascript:` link survives. The README is clear about this: "If you render untrusted Markdown, sanitize the resulting HTML (for example with `sanitize-html` or DOMPurify) before embedding it."

### The reference-style link gap

Markdown has three ways to write a link by reference: full (`[docs][ref]`), collapsed (`[ref][]`) and shortcut (`[ref]`), each with a definition like `[ref]: https://example.com` elsewhere in the document. In mdast, inline links are `link` nodes, but reference-style links are `linkReference` nodes. The plugin visits only `'link'`, so reference-style links render without the attributes.

On `master`, `[docs][ref]` with `linkAttributes: { target: '_blank' }` gives `<p><a href="https://example.com" title="T">docs</a></p>`: the title from the definition is there, but `target` is not. The same happens for the collapsed and shortcut forms. Draft [#51](https://github.com/LLazyEmail/generator-markdown-to-html/pull/51) found this while adding tests and wrote: "The reference-style link behavior looks like a bug in `src/index.ts`." Draft [#52](https://github.com/LLazyEmail/generator-markdown-to-html/pull/52) fixes it by changing the visitor to `visit(tree, ['link', 'linkReference'], ...)`. I built #52 locally and reran the same input: the output became `<p><a href="https://example.com" target="_blank">docs</a></p>`. Footnote references (`footnoteReference`) and reference images (`imageReference`) are different node types, so the fix leaves them alone.

### Plugins from the caller

`usePlugins` is a short helper that loops over a list and calls `processor.use()` for each entry, unpacking `[plugin, options]` tuples. It lets callers extend the pipeline without forking the package. A custom remark plugin sees the Markdown tree; a custom rehype plugin sees the HTML tree. For example, a rehype plugin that adds a class to headings turns `# H` into `<h1 class="heading">H</h1>`. Because custom remark plugins run after `remarkLinkAttributes`, they can override link attributes, and rehype plugins see the attributes already applied.

The processor is typed as `any`. The comment in the source explains why: "plugins are added conditionally, which unified's chained generics cannot express." The plugin arrays are `Array<any | [any, any]>` too, and `tsconfig.json` has `strict: false`. The public types are still useful (`MarkdownToHtmlOptions` is exported with JSDoc), but inside the pipeline there is no type checking.

### Purity and errors

The README says the function "is pure: no file or network access, no logging." That is true of `src/index.ts`. Errors are not caught: a plugin that throws rejects the returned promise. Input is not validated either. In my checks, `null` and `undefined` returned an empty string, while the number `42` threw `TypeError: Cannot use 'in' operator to search for 'cwd' in 42` from inside unified. A plugin list that is a string throws `Expected usable value`.

---

## Packaging: one bundle for ESM and CommonJS

The unified packages are ESM-only. If a CommonJS consumer did `require()` on a package that imported them at runtime, Node would fail with `ERR_REQUIRE_ESM`. The fix is in `tsup.config.ts`: every unified package is listed in `noExternal`, so tsup bundles them into the output instead of leaving them as imports.

```ts
noExternal: [
  'unified',
  'remark-parse',
  'remark-gfm',
  'remark-rehype',
  'rehype-stringify',
  'unist-util-visit',
  'remark-stringify',
  'unified-stream',
],
```

The comment above it says: "These packages are ESM-only; leaving them external breaks the CJS build with ERR_REQUIRE_ESM on Node. The resulting bundles are small and self-contained." "Small" is relative: the ESM bundle `dist/index.js` is about 420 KB and the CommonJS `dist/index.cjs` about 420 KB, because the whole Markdown and HTML parser stack is inside. The packed tarball is 603.8 kB (3.0 MB unpacked) with 9 files, most of it source maps.

Two entries in that list, `remark-stringify` and `unified-stream`, are not imported by `src/index.ts` at all. They are used only by the legacy example scripts, so bundling them changes nothing for the library, but it is a leftover worth knowing about.

Because everything is bundled, the runtime dependencies moved to `devDependencies` in #37. `package.json` has no `dependencies` field at all. That is correct for a bundled package: consumers install nothing extra.

The `exports` map serves both module systems with matching types:

- `import` → `./dist/index.js` with `./dist/index.d.ts`
- `require` → `./dist/index.cjs` with `./dist/index.d.cts`
- `./package.json` → `./package.json`

`markdownToHtml` is both a named and the default export. `sideEffects: false` lets bundlers drop it if unused, and `files: ["dist"]` means only `dist` (plus README, LICENSE and `package.json`) is published. `engines.node` is `>=18.0.0`, while the README notes that developing the package needs Node 22+ for the test tooling.

I ran the packaging checks CI runs: `publint --strict` reported "All good!", and `attw --pack . --profile node16` showed green for type resolution from both CJS and ESM.

---

## The examples folder

`examples/` holds the 2021 demo scripts, moved there by #27 and converted to TypeScript: `examples/prefix-heading.ts`, `examples/custom-link-plugin.ts` and `examples/source.md`. They are not part of the published package. They are useful as a record of how the library started, but they are demos, not usage guides for the current API: both build their own unified processor instead of calling `markdownToHtml`.

They also carry quirks from the original script. `prefix-heading.ts` accepts a `prefix` option but hard-codes `'Breaking '`, and it prefixes every text node in the tree whenever any level-1 heading exists. Its `source.md` contains only a link, so running it with `npx tsx examples/prefix-heading.ts` never shows the prefix; the output link gets `class="styles22"` from a second inline plugin. `custom-link-plugin.ts` logs each link node and sets `target`, `rel` and `class`, producing `<a href="https://developer.mozilla.org" target="_blank" rel="noopener" class="hello">`. Draft [#53](https://github.com/LLazyEmail/generator-markdown-to-html/pull/53) adds four new examples that do use `markdownToHtml` (`01-basic.ts`, `02-link-attributes.ts`, `03-custom-plugins.ts`, `04-batch-files.ts`) plus an `examples/README.md` that describes the legacy ones, and keeps the legacy files unchanged.

---

## Tests

`tests/index.test.ts` has 12 tests in one `describe('markdownToHtml')` block, run by Vitest 5.1.0. They cover:

- headings and paragraphs;
- the default export being the same function as the named export;
- GFM on by default (a table and strikethrough) and `gfm: false` (no table);
- links untouched without `linkAttributes`, and attributes added to every link;
- an empty string for empty input;
- a custom remark plugin that prefixes headings;
- images, fenced code blocks, unordered lists and GFM task lists.

All 12 pass locally (`Tests 12 passed (12)`). The gaps are visible: there is no test for a custom rehype plugin on `master` even though #40 added the option, none for reference-style links, and none for raw HTML or URL pass-through. There is also no coverage provider installed. The open test PRs fill most of these gaps: #51 adds 59 tests for options and plugins, #52 adds 11 for reference links, #53 adds 6 for the examples, and #54 adds 69 edge-case tests. Together that would be 157 tests.

---

## CI and releasing

`.github/workflows/ci.yml` runs on pushes and pull requests to `master` or `main` and has three jobs:

| Job | Node versions | What it does |
| --- | --- | --- |
| `build-and-test` | 22.x, 24.x | `npm ci`, typecheck, build, test |
| `package` | 22.x | build, `publint@0.3.12 --strict`, `@arethetypeswrong/cli@0.18.5 --pack . --profile node16`, `npm pack`, upload the tarball |
| `smoke-test` | 18.x, 20.x, 22.x, 24.x | download the tarball, install it into a fresh project, import from ESM and CommonJS |

That is 7 checks per run. The smoke test is the most valuable one: `scripts/smoke-test.sh` creates a temporary project, installs the tarball, and runs `check.mjs` (checks the named and default exports and `linkAttributes`) and `check.cjs` (checks that a GFM table renders through `require`). It tests the package the way a consumer gets it, on the oldest supported Node version, not the source tree.

`.github/workflows/publish.yml` runs when a GitHub release is published. It checks that the release tag matches `package.json`, then runs `npm publish --provenance --access public` with `NPM_TOKEN`; `prepublishOnly` runs typecheck, tests and build first. It has never run for a release: version `1.1.0` has never been published. The npm registry returns 404 for the package, and the repository has no git tags and no GitHub releases.

Dependencies are watched by two bots: Dependabot (`.github/dependabot.yml`, daily npm updates, ignoring `typescript >=6.1.0` because "typescript-eslint 8.x (and tsup's dts build) require typescript <6.1") and Renovate (`renovate.json`, `config:recommended`). There is no lint step: `eslint`, `@eslint/js` and `typescript-eslint` are installed, but there is no `eslint.config.*`, and `npx eslint .` fails with "ESLint couldn't find an eslint.config.* file."

There is no auto-rebase workflow on `master` either. Draft [#56](https://github.com/LLazyEmail/generator-markdown-to-html/pull/56) adds `.github/workflows/auto-rebase-prs.yml`, which calls `LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml` pinned to `d21107a8e832694916967900df1aedb041fa0e50` (v1.0.0), the shared workflow in [LLazyEmail/pr-rebase](https://github.com/LLazyEmail/pr-rebase).

---

## Design decisions and trade-offs

1. **One function instead of a configurable tool.** No CLI, no files, no config. Callers that want batch conversion write a small loop, as #53's `04-batch-files.ts` shows.
2. **Bundle everything.** Larger output files, but ESM and CommonJS both work on Node 18+, and consumers get zero transitive dependencies.
3. **GFM on by default.** Most Markdown people write today assumes tables and task lists. `gfm: false` is there for strict CommonMark.
4. **Link attributes through `data.hProperties`.** It reuses what `remark-rehype` already does instead of walking hast, but it only works for node types the plugin visits, which is exactly how the reference-link gap happened.
5. **Drop raw HTML, don't sanitize URLs.** Safe against injected tags by default, but not against dangerous URLs. Sanitizing is left to the caller and documented.
6. **Loose internal types.** `any` inside the pipeline keeps conditional plugin chains simple, at the cost of no type safety there.

---

## How to use it or contribute

```bash
npm install generator-markdown-to-html   # not on npm yet; install from the repository or a tarball
```

Until the first release, build it yourself: clone the repository, then `npm ci`, `npm run build`, and `npm pack`, and install the tarball.

For development: `npm run typecheck`, `npm run build`, `npm test`, and `npm run smoke`. The default branch is `master`. There is no `AGENTS.md` on `master`; draft #50 adds one.

---

## What's next

As of 29 December 2026 there are 11 open pull requests, all green with 7/7 checks and all `MERGEABLE`/`CLEAN`: drafts #50–#56 and Dependabot #46–#49.

- **#52 before #51.** #52 fixes reference-style links. #51 adds tests, including one named "does not currently apply attributes to reference-style links" that expects `[docs][ref]`, `[ref][]` and `[ref]` to render without the attributes. The two PRs touch different files, so git merges them cleanly in either order, but the combined result fails that one test. The fix is to merge #52 first, then update that test in #51. #52's description already recommends this, and #55 verified that with the test updated, 157 tests pass.
- **#55, the execution plan.** `docs/plans/next-cycle-execution-plan.md` proposes the merge order #52, #51, #50, #53, #54, then the Dependabot PRs (#48, #46, #49 after a rebase, #47), because #49 conflicts in the lockfile with #46 and #47. It also lists five branches from 6 November 2026 that were never opened as PRs, one of which, `feat/optional-sanitize`, is broken because it imports `rehype-sanitize` without adding the dependency. It asks five yes/no questions: the merge order, whether to publish `1.1.0`, whether to add linting, whether to revive frontmatter stripping, and whether to rebuild optional sanitization.
- **#56, auto-rebase.** Adds the shared pr-rebase caller so open PRs stay current after the first merge.
- **Docs drift.** The README options table is missing `remarkPlugins` and `rehypePlugins`, and the organization modules index still describes the package as "FIXED".
- **First release.** Publishing `1.1.0` needs a tag, a GitHub release and `NPM_TOKEN`, and is best done after #52 lands so the reference-link fix ships in the first release.

The lesson from this small repository is that packaging and verification can be most of the work. The conversion itself is a straight unified pipeline of about a hundred lines. What turned a 2021 demo script into something a stranger could install is the dual-format bundle, the tarball smoke test on four Node versions, and publint and attw checks. And the one real bug came from a detail of the syntax tree, `link` versus `linkReference`, that only showed up once someone wrote tests for the options.

---

*Sources and links: see [`generator-markdown-to-html-sources.md`](./generator-markdown-to-html-sources.md).*
