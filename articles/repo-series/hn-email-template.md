---
title: "From a Monolithic Newsletter to a 376-Line Generator: How hn_email_template Builds the HackerNoon Email"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [html-email, nodejs, javascript, architecture, opensource]
series: repo-series
repo: https://github.com/LLazyEmail/hn_email_template
---

# From a Monolithic Newsletter to a 376-Line Generator: How hn_email_template Builds the HackerNoon Email

*Part of a series on the repositories behind LLazyEmail. This one is where the HackerNoon newsletter takes its final shape: one HTML file that has to look right in Gmail, in Apple Mail, and in Outlook, which still renders email with Microsoft Word's engine.*

---

## The hook: five years, four architectures, one email

[hn_email_template](https://github.com/LLazyEmail/hn_email_template) started on 9 November 2021 with the commit `8165d463 moving template here`. Since then it has collected 1,021 commits, 316 pull requests and 58 issues. For most of that time it was a large package: a `Work/` directory with its own Rollup, Babel and Jest setup, a display pipeline that mapped, validated and rendered each section of the email, a template registry, and a set of component packages.

Today the code that actually produces the newsletter is small. Three files in `scripts/` do the rendering:

| File | Lines | Role |
| --- | --- | --- |
| `scripts/generate-template.js` | 188 | CLI, argument parsing, data loading, `renderHn()` |
| `scripts/hn-parts.js` | 140 | The HackerNoon chrome: head, preheader, main layout, footer |
| `scripts/hn-blocks.js` | 48 | Data-driven blocks: the sponsor ad and the image grid |

That is 376 lines, plus a 43-line `node:test` suite. The document shell around them comes from a published package, [`@llazyemail/template-runtime-display`](https://github.com/LLazyEmail/template-runtime-display), locked at 1.2.1. The old code was not deleted. It was moved under `archive/legacy/` in October 2026, and the archive README records what each piece did and how to get it back.

This article walks through how the current generator works, what it inherited from the older designs, and what is still open.

## What it is, and why it exists

The README opens with the original purpose: "Plain-JavaScript functions for generating production-ready HTML email templates — built for the Hackernoon newsletter pipeline and the broader `markdown-to-email` project."

The problem it describes is the usual one for email: "HTML email markup is notoriously fragile. It relies on HTML4-era table-based layouts, inline styles, and a maze of compatibility quirks across email clients." When the HackerNoon team wanted to automate newsletter generation in [markdown-to-email](./markdown-to-email.md), keeping one giant template string stopped working. The first answer was to split the template into small function components, and to separate the outer structure (head, body wrapper, footer) from the inner content (articles, sponsor blocks, preview text).

The repository went through four phases, which `docs/history/README.md` summarizes:

1. **Plain JS components.** One big HTML email split into function components: outer template, inner components, Typography and Miscellaneous.
2. **The `Work/` package.** A Rollup/Babel/Jest build, the display pipeline (mapper, then model, then display), a template registry, fixtures, and CI rules for `Work/`.
3. **The module split.** Extraction into `packages/template-engine`, `packages/template-presets-hn`, a local `packages/template-runtime-display`, and `sub-modules/outerTemplate`, with boundaries written down in ADR 0001.
4. **Current.** `scripts/generate-template.js` on the published `@llazyemail/template-runtime-display`.

In the LLazyEmail ecosystem, this repository is a consumer, not a library. It takes the document shell and the email linter from `template-runtime-display`. The README also lists `markup-generator` (used by the legacy `Work/` path to write files), `markdown-to-email` (the pipeline the template was built for) and `email-template-workflows` (a reusable CI action for rendering email HTML). It does not depend on [`generate-template`](./generate-template.md); the execution plan in draft PR [#373](https://github.com/LLazyEmail/hn_email_template/pull/373) proposes an optional adapter for that.

## Architecture

```mermaid
flowchart LR
  subgraph Inputs
    D["content/content2.js<br/>title, preview, ads, images"]
    C["--content body.html<br/>(optional)"]
  end
  subgraph Scripts["scripts/"]
    CLI["generate-template.js<br/>parse args, load data, renderHn()"]
    PARTS["hn-parts.js<br/>head, preheader, main, footer,<br/>html/body attributes"]
    BLOCKS["hn-blocks.js<br/>adsHtml, imageGridHtml"]
  end
  RT["@llazyemail/template-runtime-display<br/>document() + XHTML_DOCTYPE"]
  OUT["generated/hn.html<br/>or generated/hn-without-ads.html"]
  subgraph Checks["Verification"]
    T["generate-template.test.js<br/>node:test, 3 tests"]
    L["lintEmail<br/>(template-runtime-display/quality)"]
    CI["Node.js CI<br/>scripts job on Node 24,<br/>artifact generated-hn-html"]
  end
  D --> CLI
  C --> CLI
  CLI --> BLOCKS
  CLI --> PARTS
  BLOCKS --> CLI
  PARTS --> CLI
  CLI --> RT
  RT --> OUT
  OUT --> T
  T --> L
  CI --> T
  CI --> OUT
```

The split is simple. `hn-parts.js` owns markup that is the same for every HackerNoon issue: the head, the hidden preview text, the 600-pixel container and the footer. `hn-blocks.js` owns markup that depends on the dataset. `generate-template.js` glues them together and hands the slots to the runtime, which writes the doctype, the `<html>` tag and the `<body>` tag.

## How it works, step by step

### Step 1: read the dataset

The default dataset is `content/content2.js`, resolved relative to the script location. `--data` accepts `.js`, `.mjs`, `.cjs` or `.json`, and those paths are resolved from the current working directory. JSON is parsed with `JSON.parse`; JavaScript modules are loaded with a dynamic `import()`, and the loader takes `mod.default ?? mod`.

All three datasets in `content/` share one shape:

```js
{
  preview: string,   // preheader text shown in inbox summary
  title:   string,   // newsletter title / subject line
  ads:     Array,    // ad block descriptors [{ slogan?, link?, logo? }]
  images:  Array,    // image blocks [{ imageN: { src, link } }]
}
```

`content1.js` is the canonical dataset, `content2.js` the "HN JSON-authored variant", and `content3.js` the markdown-derived variant. I rendered all three. `content1` and `content2` produce byte-identical output (128 lines, 9,592 bytes). `content3` is the same except for the image grid: its header comment explains that it has 5 images instead of 6, "because the source markdown file (`content/sources/01-hackernoon-source.md`) references only 5 distinct image blocks." The grid pads the odd row with an empty cell.

The `ads` array is unusual. In `content2.js` one sponsor is split across three entries, one with `slogan`, one with `link`, and one with `logo`. The image entries use single-key wrappers such as `{ image1: { src, link } }`, which the dataset comments say exist "to match the display-pipeline contract" of the old pipeline.

### Step 2: get the body content

If `--content` points at an HTML file, that file becomes the body. If not, `buildFallbackContent(data)` writes a small centered table with the title in an `<h1>` and the preview in a `<p>`. CI uses the fallback: the `scripts` job runs `node generate-template.js --out=../generated/hn.html` with no `--content`.

The sample markdown-derived body still exists, at `archive/legacy/Work/src/content-from-markdown.html` (270 lines). Passing it with `--content` produced a 389-line, 24,160-byte email, compared with 128 lines for the fallback.

### Step 3: build the data-driven blocks

`renderHn()` assembles up to three blocks, drops the empty ones, and joins them with newlines:

```js
const blocks = [
  content || buildFallbackContent(data),
  includeAds ? adsHtml(data.ads) : null,
  imageGridHtml(data.images),
]
  .filter(Boolean)
  .join('\n');
```

`adsHtml` merges the split ad entries into one object with a reduce over spreads. If there is neither a slogan nor a logo it returns an empty string, so a dataset without ads gets no ad table. Otherwise it renders a `table.hnAds` with the logo (200 by 100) and the slogan, both linked. A missing link falls back to `#`.

`imageGridHtml` unwraps the single-key wrappers (`Object.values(entry)[0]`), skips entries without a `src`, and lays the images out two per row. Each image is 220 by 220 and links to its `link`, or to its own `src` if there is no link. An odd last row gets an empty `<td width="50%">`.

Both functions pass every dataset value through `escapeHtml` from the runtime. The `title` and `preview` are not escaped on `main`; more on that below.

### Step 4: wrap it in the HackerNoon chrome

`mainHtml()` puts the blocks into the layout that email clients expect. From the outside in:

- a `<center>` element,
- `table#bodyTable`, full width, with the background color,
- `td#bodyCell`,
- an Outlook-only conditional comment, `<!--[if (gte mso 9)|(IE)]>`, that opens a fixed 600-pixel table, because Outlook ignores `max-width`,
- `table.templateContainer`, with `max-width: 600px !important` for everyone else,
- four rows: `templatePreheader` (logo top, empty by default), `templateHeader` (the content blocks), `templateBody` (logo bottom, empty by default), and the footer.

The footer comes from `footerHtml()`. It renders six social icons (Twitter, Facebook, Instagram, website, YouTube, and a `mailto:stories@hackernoon.com` icon whose image is named `forwardtofriend`), then the copyright line, the mailing address, the Mailchimp unsubscribe tag `*|UNSUB|*`, and the sponsor link. `FOOTER_DEFAULTS` fills in anything the dataset does not override, and the copyright uses `new Date().getFullYear()`, so the output I generated says "Copyright © 2026 Hacker Noon".

Above the layout, `preheaderHtml()` writes the preview text into a hidden `span.mcnPreviewText`, with `display:none`, zero size, `opacity:0` and `mso-hide:all`. That is the text inboxes show next to the subject line.

### Step 5: build the head

`headHtml()` writes the charset, the `X-UA-Compatible` and viewport meta tags, the title, and a `<style>` block. The styles are short: paragraph margins, collapsed tables, full-height body, the hidden preview class, the 600-pixel container, and the footer text style (Source Sans Pro, 12px, `#656565`, centered).

It also carries two Outlook tricks. `<!--[if gte mso 15]>` wraps Office document settings that allow PNG and set 96 pixels per inch. And the Google Fonts `<link>` (Merriweather, Merriweather Sans, Source Sans Pro) sits inside `<!--[if !mso]><!-->`, so Outlook skips it and other clients load the web fonts.

### Step 6: let the runtime write the document

The final call is:

```js
return document({
  doctype: XHTML_DOCTYPE,
  lang: false,
  htmlAttributes: HTML_ATTRIBUTES,
  bodyAttributes: BODY_ATTRIBUTES,
  headHtml: headHtml({ title: data.title || '[Generated Template]' }),
  preheaderHtml: preheaderHtml({ preview: data.preview || '' }),
  mainHtml: mainHtml({
    content: blocks,
    footer: footerHtml(data.footer),
  }),
});
```

The comments in the code explain why it calls `document()` and not the runtime's `xhtmlDocument()`: `xhtmlDocument()` hard-codes `htmlAttributes`, so it cannot add the VML and Office namespaces. `HTML_ATTRIBUTES` sets `xmlns`, `xmlns:v` and `xmlns:o`, which Outlook needs for VML. `BODY_ATTRIBUTES` restores the old body style, including `-ms-text-size-adjust` and `-webkit-text-size-adjust`. Both were restored in [#332](https://github.com/LLazyEmail/hn_email_template/pull/332), one day after [#329](https://github.com/LLazyEmail/hn_email_template/pull/329) moved the generator onto the runtime.

The output starts like this:

```html
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
```

### Step 7: choose the variant and write the file

`--template` accepts `hn` (the default) or `hn-without-ads`. The second one sets `includeAds` to false and keeps everything else. It was added in [#362](https://github.com/LLazyEmail/hn_email_template/pull/362) to match the archived preset's `featureFlags.ads: false`. Any other id throws `unknown --template "..." (supported: hn, hn-without-ads)` and exits with code 1.

The default output path is `generated/<templateId>.html`. `writeOutput` creates the directory if needed. `--out` is resolved from the current working directory.

## Email client constraints

The rules for this markup are written down in `AGENTS.md`: "Email markup: tables + inline styles, no flex/grid (keeps `lintEmail` clean)." The code follows them:

- Layout is nested tables with `border="0" cellpadding="0" cellspacing="0"`.
- Outlook spacing fixes are inline: `mso-table-lspace: 0pt; mso-table-rspace: 0pt` and `mso-line-height-rule: exactly`.
- Images have explicit `width` and `height` attributes and `display:block`, so blocked images do not collapse the layout.
- The head keeps a small `<style>` block for things inline styles cannot do well, such as media-independent class rules and the hidden preheader.

The test suite checks the result with `lintEmail` from `@llazyemail/template-runtime-display/quality`, with one rule turned off: `no-external-stylesheet`, because the Google Fonts link is there on purpose. I ran the suite on `main`. It passes, and it prints five warnings for the default render: two `link-hygiene` warnings, one `html-lang-and-title` warning ("Missing lang attribute on <html>", because the generator passes `lang: false`), and two `dark-mode-contrast` warnings. The execution plan in #373 reports the same five warnings for all 12 combinations of datasets, fixtures and variants it rendered.

## The component packages that stayed

Three packages under `sub-modules/` are still built and tested in CI, even though the generator in `scripts/` does not import them:

| Directory | npm name | Version in repo | What it holds |
| --- | --- | --- | --- |
| `sub-modules/Typography` | `atherdon-newsletter-js-layouts-typography` | 3.1.0 | Headings, paragraphs, links, lists, images, separators, buttons |
| `sub-modules/innerComponents` | `atherdon-newsletter-js-layouts-body` | 3.2.0 | Headline, top and bottom logos, preview text, sections, sponsor block, CTA list |
| `sub-modules/Miscellaneous` | `atherdon-newsletter-js-layouts-misc` | 3.0.0 | Address, copyright, fonts, unsubscribe, sponsorship link |

Each is a Rollup package that builds CommonJS, ES module and IIFE bundles, with Jest tests and the older `.eslintrc` setup. `innerComponents` depends on `atherdon-newsletter-js-layouts-misc`. Their components validate inputs: for example, `unsubscribeComponent` calls `assertNonEmptyString` before returning its markup.

One thing to know before publishing: the npm registry lists `atherdon-newsletter-js-layouts-typography` at 4.0.2, and that package's repository field points to `LLazyEmail/_trying_simple_tags`, not to this repository. The copy here is at 3.1.0.

## Testing and CI

The generator suite, `scripts/generate-template.test.js`, has three tests:

1. It renders with a title and preview and checks the XHTML doctype, the three namespaces on `<html>`, the body style, the `<title>`, the preheader, and the six layout ids.
2. It renders `content2` and checks the ads block, the Bridgecrew logo and the image count, then runs `lintEmail` and fails on any finding with severity `error`.
3. It renders `hn-without-ads` and checks that the ads block and the sponsor logo are gone, while the image grid, footer and `bodyTable` stay.

On `main` this passes 3/3. Locally, the sub-modules pass too: Typography 114 tests with 27 snapshots, innerComponents 43, Miscellaneous 33, all with lint and build clean.

There are seven workflows in `.github/workflows/`:

- **`node.js.yml`** has a `scripts` job on Node 24 that installs with `npm ci` from GitHub Packages, runs the tests, generates `generated/hn.html` and uploads it as the `generated-hn-html` artifact for 7 days. Its `sub-modules` matrix runs lint, build and test for all three packages on Node 22 and 24.
- **`eslint.yml`** runs ESLint 9 with the flat config in `scripts/eslint.config.js`, only inside `scripts/`, and uploads SARIF. The config lives under `scripts/` so the sub-modules keep their own legacy configs.
- **`codeql-analysis.yml`** runs CodeQL for JavaScript.
- **`changesets.yml`** ("Version packages") opens the version PR, or tags and creates GitHub Releases after it merges.
- **`npm-publish.yml`** runs after a successful Version packages run, on a published release, or by manual dispatch. It builds and tests the sub-modules and runs `npx changeset publish --no-git-tag`.
- **`add-changeset.yml`** and **`add-bot-changeset.yml`** add changeset files, the second one automatically for Renovate and Dependabot PRs.

The Changesets setup arrived on 29 November 2026 in [#363](https://github.com/LLazyEmail/hn_email_template/pull/363), followed by five fix PRs (#364 to #368). The root `package.json` only holds the Changesets scripts, and `pnpm-workspace.yaml` lists `sub-modules/*` for Changesets discovery only. It is deliberately not an npm workspaces field, because that would make npm ignore the sub-modules' own lockfiles and break CI. The latest publish run on `main`, [run 46277725213](https://github.com/LLazyEmail/hn_email_template/actions/runs/46277725213), succeeded and printed "No unpublished projects to publish."

## Real examples from the history

### Moving onto the runtime

On 26 October 2026, commit `f13b487e` ("refactor(scripts): render generate-template via @llazyemail/template-runtime-display", [#329](https://github.com/LLazyEmail/hn_email_template/pull/329)) made the generator a thin caller of the shared runtime. The next day brought the `scripts` job on Node 24 (#331), the restored Outlook namespaces and body attributes (#332), and the ads block and image grid with lint checks in tests (#333).

### Archiving instead of deleting

Before the cleanup, a run of small removal PRs (#348 to #353 and #355 to #358) was closed without merging; only #354 and #347 from that batch landed. What landed instead was [#361](https://github.com/LLazyEmail/hn_email_template/pull/361), which moved `Work/src`, `Work/tests`, `outerTemplate` and the local packages under `archive/legacy/`. The archive README has a table of what each moved path did and what replaced it, and a recovery commit, `2964317676761f00b8ac74550c2ddc61523fcd98`, the last `main` commit that still had those paths in place. `archive/` holds 173 tracked files.

### Keeping the README

The README is 938 lines. In #343 it gained a "Current state (start here)" section at the top, and the older sections stayed, marked with legacy callouts where they are outdated. Older READMEs were moved to `docs/history/` rather than removed.

## Design decisions and trade-offs

- **Strings over a pipeline.** The old display pipeline validated each section through mapper, model and display stages. The current generator builds template strings directly and leaves the document assembly to the runtime. That is much less code, but the validation moved out with the pipeline.
- **`document()` over `xhtmlDocument()`.** A small loss of convenience buys the Outlook namespaces.
- **Escaping only in the blocks.** `hn-blocks.js` escapes ads and images. `title` and `preview` go into the output as they are.
- **Archive over removal.** Recovery is a single `git checkout` away, at the cost of 173 archived files in the tree.
- **Sub-modules kept in CI.** They still lint, build and test on two Node versions, although the live generator does not use them.

## How to use it or contribute

```bash
cd scripts
export NODE_AUTH_TOKEN=<GitHub token with read:packages>
npm ci
npm test
npm run generate
# or:
node generate-template.js --data=../content/content2.js --out=../generated/hn.html
node generate-template.js --template=hn-without-ads --out=../generated/hn-without-ads.html
```

Node 24 is required for `scripts/`, and `@llazyemail/*` packages come from GitHub Packages, so `npm ci` fails with 401 or 404 without a token that can read packages. `AGENTS.md` is the short guide for agents and new contributors. User-facing changes to a published sub-module need a changeset.

## Lessons learned

- **A shared runtime shrinks a template repository.** Once the document shell and the linter lived in `template-runtime-display`, the HackerNoon-specific part fit in under 400 lines.
- **Port the quirks explicitly.** Moving to a shared shell dropped the Outlook namespaces and body styles, and they had to be restored the next day. Email markup carries client fixes that are easy to lose in a refactor.
- **Archive with a map.** The archive README's table of "what it did" and "replaced by" is what makes the move safe to review.
- **Docs drift behind fast refactors.** Several guides still describe the `Work/` layout.

## What's next

Six draft PRs are open, all green in CI:

- [#369](https://github.com/LLazyEmail/hn_email_template/pull/369) adds the missing MIT `LICENSE` file. The README badge links to `LICENSE`, which does not exist on `main`, and the License section points to `Work/package.json` instead.
- [#370](https://github.com/LLazyEmail/hn_email_template/pull/370) fixes broken relative links in `CONTRIBUTING.md` and `docs/`, and restores the "Where to add new code" section.
- [#371](https://github.com/LLazyEmail/hn_email_template/pull/371) adds 47 edge-case tests and fixes three bugs: unescaped `title` and `preview` (the default preview contains "Q&A", which `main` writes as a raw `&`), a crash on `null` image entries, and an infinite loop in `imageGridHtml` for a zero or negative column count.
- [#372](https://github.com/LLazyEmail/hn_email_template/pull/372) adds runnable examples under `examples/` with smoke tests.
- [#373](https://github.com/LLazyEmail/hn_email_template/pull/373) adds a next-cycle execution plan. It recommends merging #369, #370, #371 and #372 in that order, and asks for five yes/no decisions.
- [#374](https://github.com/LLazyEmail/hn_email_template/pull/374) adds the shared auto-rebase workflow from `LLazyEmail/pr-rebase`.

Stale docs on `main`, several of them listed in the plan: `AGENTS.md` says only `--template=hn` is supported and that there is no root `package.json`; `CONTRIBUTING.md` and `tests/README.md` still say to run tests from `Work/`, which has no `test` script; and `generated/README.md` mentions a nonexistent `Work/scripts/generate-template.js`. Generating from `content/content2.js` also prints a Node `MODULE_TYPELESS_PACKAGE_JSON` warning.

If you maintain one branded email that has to survive Outlook, the pattern here is worth copying: keep the brand-specific markup in a few small files, let a shared runtime own the document shell, lint the output in tests, and archive the old implementation with a map instead of deleting it.
