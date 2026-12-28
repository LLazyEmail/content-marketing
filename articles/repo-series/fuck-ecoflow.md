---
title: "How fuck-ecoflow works: turning 1,850 commits into a bilingual documentation site"
series: "How my repositories work"
repo: https://github.com/atherdon/fuck-ecoflow
tags: [docusaurus, git-lfs, documentation, github-actions, media, i18n]
---

# How fuck-ecoflow works: turning 1,850 commits into a bilingual documentation site

The name is blunt on purpose. `fuck-ecoflow` started as a notebook about building **portable charging stations** for frontline units. The goal was to find alternatives to expensive commercial power stations, EcoFlow being the best-known brand: self-built units, which the repo calls "white box" (`docs/charging-station/wb-vs-ecoflow/`), designed around LiFePO4 cells and parts volunteers can source. Today `docs/intro.md` describes a field charging case for drone and reconnaissance positions: a box with tablets, batteries and cables packed together, which is faster to deploy and tear down and easier to protect or evacuate than a standalone station.

The problem statement in `docs/00-Problem/problem-statement.md`, written from the Pokrovsk direction, explains why. Positions get discovered and shelled, evacuation is hard, heavy equipment is left behind, and most of the equipment is purchased by volunteers.

Over almost seven months the repository grew beyond charging stations into outsourced engineering projects, communication with partners, team pages, status reports, supply orders and 3D-print notes. AssemBLYA, which started here, later became its own repository. The project is published as a Docusaurus site in English and Ukrainian at [https://atherdon.github.io/fuck-ecoflow/](https://atherdon.github.io/fuck-ecoflow/).

This article is part of a series about my repositories. The numbers describe `main` at commit [`a622077`](https://github.com/atherdon/fuck-ecoflow/commit/a6220770242f7d7201ee4cbbec1cc3711f435daf), as inspected on 2026-12-29. The previous edition described the site in mid-November, when it was English only. The [sources file](./fuck-ecoflow-sources.md) lists the files and commands behind this one.

## The repository at a glance

| | |
| --- | --- |
| First commit | 2026-06-02 |
| Commits on `main` | 1,850, of which **1,189 in June 2026** |
| Authors | Arthur Tkachenko 1,389 · petroved 209 · github-actions[bot] 156 · Cursor Agent 65 · renovate[bot] 23 · atherdon 8 |
| Pull requests | 186 merged, 6 closed without merging, 27 open |
| Docs | 153 Markdown files under `docs/`, 3 of them drafts; 40 Ukrainian locale files |
| Other pages | 1 custom page (`src/pages/index.js`); 0 blog posts |
| Media | 1,005 tracked files in total; 669 images; 669 Git LFS objects totaling 195.9 MiB |
| Stack | Docusaurus 3.10.2, React 19.3.1, local search, client redirects, English and Ukrainian |
| CI | 15 workflows with 16 jobs, all calling `LLazyEmail/documentation-actions` at `@v2` |

The commit messages tell you how most content arrived:

There are 239 commit messages starting with `Rename`, 173 saying `Add files via upload`, 163 saying just `111`, 140 starting with `Update`, 98 with `Delete`, 92 with `Create`, and 75 saying just `333`.

That's the GitHub web UI, mostly on a phone, used as a field notebook. The engineering side of the repo exists to make that workflow safe, not to replace it. The later history looks different: November and December account for 515 commits, many of them small pull requests and bot updates to the changelog and page index.

## What the site contains

The folders under `docs/` are still close to the original notebook:

| Path | Markdown files | Contents |
| --- | ---: | --- |
| `docs/00-Problem/` | 3 | Problem overview, problem statement, situation |
| `docs/charging-station/` | 60 | Overview, specification, versions, completed cases, tasks, inspiration and notes |
| `docs/01-outsourcing-engineering/` | 21 | Small products, Lesnik, drone net gun, Kyiv-Mohyla Academy and other projects |
| `docs/communication/` | 28 | Partners, outreach, newsletters and transcripts |
| `docs/reports/` | 12 | Status, wires, powerbanks, contributors and raw notes |
| `docs/orders/` | 11 | Supply lists and tools |
| `docs/maintainers/` | 5 | Repository organization, translations, media audit and video manifest |
| `docs/14-3d-to-print/` | 4 | 3D-printing notes |
| `docs/team/` | 4 | Lab, partners and members, veteran business |
| `docs/` root | 5 | Start here, how to read the site, glossary, feedback and the generated page index |

November's article counted 186 docs pages. The lower number is mostly consolidation. At the end of November a series of pull requests combined duplicate cases and notes, and paired English and Ukrainian pages that had previously been separate documents (#169–#199). In December, further pull requests continued that work: all Antey Energy content moved onto one page, and Vitaliy's subpages were merged into one. PR #171 also removed the five maintainer pages about EcoFlow's API, MQTT, BLE, Modbus and related projects. Their old URLs redirect to `/docs/maintainers`.

Three files still have `draft: true`, which keeps them out of production builds without deleting them. Another 12 Markdown notes sit in the root `abs-dont-look-here/` folder, outside the Docusaurus content directories.

The classic preset still enables the blog with `showReadingTime: true`, and search is configured to index blog content, but there is no `blog/` directory. The only custom page is the homepage.

## Architecture

```text
 GitHub web UI / phone uploads, small pull requests
                    |
          +---------+------------------+
          |                            |
       docs/*.md                 media files
   English + Ukrainian         Git LFS via .gitattributes
          |                            |
          |  scripts/i18n-uk-docs.json |
          +--> scripts/sync-uk-docs.mjs
          |        |                   |
          |   i18n/uk/.../current/ <---+  (relative image paths)
          |   25 copies + 15 translations
          |        |
          +--------+--------+----------+
                            |
                 pull request checks
       naming, media, images, i18n, lint, script tests
                            |
                           main
          +-----------------+-----------------+
          |                 |                 |
     CHANGELOG.md    docs/pages-index.md    Docusaurus build
                                              |
                         plugins: uk link rewriting, language status,
                                  redirects, local search
                                              |
                               build/ (en)   build/uk/ (uk)
                                              |
                                atherdon.github.io/fuck-ecoflow/
```

### Docusaurus configuration

`package.json` requests `@docusaurus/core` `^3.10.2`, and `package-lock.json` pins the core package, the classic preset and the client redirects plugin to 3.10.2. There is no server or database. The site needs no EcoFlow cloud credentials to build.

`docusaurus.config.js` sets the URL to `https://atherdon.github.io` and the base path to `/fuck-ecoflow/`. Broken site links throw (`onBrokenLinks: 'throw'`), while broken Markdown links and images only produce warnings. The separate strict image check, described below, compensates for the image warning. Search comes from `@easyops-cn/docusaurus-search-local` (0.55.3), which indexes docs, blog and pages and returns up to 10 results.

### Redirects after moves and merges

Pages move a lot here, so the site uses `@docusaurus/plugin-client-redirects`. The `manualRedirects` array has **63 entries**. Together with one generated entry, they cover **158 old URLs**.

The entries also preserve old language-specific pages. When the English and Ukrainian problem statements became one page in two locales, both previous addresses started redirecting to `/docs/00-problem/problem-statement`.

The AssemBLYA redirect changed since November. It no longer walks a live folder of AssemBLYA documents. `getAssemblyaRedirects()` combines 3 historical prefixes with 18 suffixes, producing 54 old addresses, and sends all of them to `/docs/outsourcing-engineering`:

```js
function getAssemblyaRedirects() {
  const from = assemblyaRedirectPrefixes.flatMap((prefix) =>
    assemblyaRedirectSuffixes.map((suffix) => `${prefix}${suffix}`),
  );

  return [
    {
      to: '/docs/outsourcing-engineering',
      from,
    },
  ];
}
```

That keeps old links from ending in a 404, although a reader who saved a specific AssemBLYA disassembly page now lands on a general section. The custom 404 page in `src/theme/NotFound/Content/index.js` offers six starting points for every other missing address.

## Two languages, two URL trees

English is the default locale and keeps the original URLs. Ukrainian lives under `/uk/`:

```js
i18n: {
  defaultLocale: 'en',
  locales: ['en', 'uk'],
  localeConfigs: {
    en: {
      label: 'English',
      htmlLang: 'en-US',
    },
    uk: {
      label: 'Українська',
      htmlLang: 'uk-UA',
    },
  },
},
```

`npm run build` builds both locales, into `build/` and `build/uk/`. `npm start -- --locale uk` starts the Ukrainian development server. A `localeDropdown` in the navbar switches between languages. The language pairs, the language notice and the i18n workflow landed on `main` together in #163 on 2026-11-27.

The field notes were originally written in whichever language the author used, so the translation system handles two different cases. `scripts/i18n-uk-docs.json` lists both.

1. **Pages written only in Ukrainian (25).** The original stays in `docs/`. `npm run i18n:sync-uk` copies the page into `i18n/uk/docusaurus-plugin-content-docs/current/` at the same relative path. The text stays the same; only relative image and document links are rewritten. Images continue to point at the original files in `docs/`, so nothing is duplicated. You edit the original and rerun the script, because the next sync overwrites the copy.
2. **English pages with Ukrainian translations (15).** These are maintained by hand in the Ukrainian tree. Seven record a `from` field naming the separate Ukrainian page they replaced. Five are marked `"status": "draft for review"`: the introduction, how to read the site, the glossary, the charging-station overview and the specification. That status is a note for reviewers; `scripts/check-i18n.mjs` doesn't act on it, so the pages are still built.

For example, the draft note `docs/charging-station/notes/vit-main/vitaliy-3/vitaliy-2025-05-25.md` references `1000069925.jpg`. Its Ukrainian copy points back to the same image:

```markdown
![1000069925.jpg](../../../../../../../../docs/charging-station/notes/vit-main/vitaliy-3/1000069925.jpg)
```

The other **113** docs files have no Ukrainian counterpart. Every page still exists under both URL trees: when Docusaurus can't find a Ukrainian file, it renders the original from `docs/`. Of the 40 Ukrainian files, one is the draft note above, so 39 of the 150 non-draft pages have a dedicated Ukrainian file.

### Keeping links working between locales

The copies created a problem for the Ukrainian build. When a page has a Ukrainian file, Docusaurus knows only that copy in the Ukrainian build. A relative link from an untranslated page to such a file broke the build.

`plugins/uk-docs-links.mjs` fixes this during compilation. `ukDocsLocalePlugin` stores the current locale in the `FUCK_ECOFLOW_DOCS_LOCALE` environment variable, relying on Docusaurus building locales one after another. `remarkUkDocsLinks`, registered as a `beforeDefaultRemarkPlugins` entry, then visits `link` and `definition` nodes:

```js
const target = path.resolve(path.dirname(file.path), decoded);
const relative = path.relative(docsDir, target).split(path.sep).join('/');
if (relative.startsWith('..')) return;
if (!fs.existsSync(path.join(siteDir, UK_DOCS_DIR, relative))) return;

node.url = `@site/${UK_DOCS_DIR}/${encodeURI(relative)}${suffix}`;
```

The plugin skips absolute URLs, anchors and non-Markdown links, preserves query strings and anchors, and leaves the English build and the Markdown files on disk unchanged.

### Telling the reader which language they're seeing

`plugins/i18n-status.mjs` reads the same JSON manifest and exposes the two lists as Docusaurus global data. `src/theme/DocItem/Content/index.js` wraps the standard document content and renders `src/components/LanguageNotice/index.js` above it. The notice links an English page to its Ukrainian translation and back, tells English readers that a Ukrainian-only page has no English version, and tells Ukrainian readers when they're seeing the untranslated original.

The interface has its own translations: 5 JSON files with 340 entries in total. `i18n/uk/code.json` holds 175 strings for the homepage, 404 page, theme and search. Another 139 sidebar strings are in `docusaurus-plugin-content-docs/current.json`, and the rest cover the navbar, footer and blog options. `npm run write-translations -- --locale uk` extracts new strings.

`npm run check:i18n` runs two checks. The first compares every generated copy with what the sync script would write. The second looks for Ukrainian files whose counterpart in `docs/` doesn't exist, because Docusaurus would silently ignore them, and checks that each listed translation exists in both languages and isn't also listed as a copy. Both pass on this commit.

## Navigation, homepage and search

In November the sidebar was a single autogenerated tree, so every uploaded folder became navigation. PR #223, on 2026-12-19, replaced that with a mostly explicit sidebar in `sidebars.js`. The reading order is: Start here, Problem, Charging station, Other projects, Team & lab, Project records, Reference. The files and URLs stayed where they were.

Two small helpers keep the sidebar readable. `doc(id, label, key)` creates a document entry with a label, and `folder(dirName)` generates children from a directory. The latter is still used in 19 places, for example the Lesnik folder and several report folders. A category that links to its folder's landing page lists its children explicitly so the landing page doesn't appear twice.

The trade-off is maintenance. Adding a new document no longer guarantees that it appears in the sidebar: you also have to add it to `sidebars.js`. The document's own `sidebar_label` in front matter overrides the label in that file.

The same day, #226 redesigned the homepage in `src/pages/index.js`. It has a full-width hero with a photo of a completed case, followed by mission, explore cards, principles, architecture and closing sections. `useBaseUrl()` prefixes image paths with the site's base path. `docs/intro.md` is a matching bilingual landing page, styled by the `.intro-*` classes in `src/css/custom.css`, which support light and dark themes and stack into one column on phones. Both language versions of `docs/charging-station/specification-only.md` also import `src/components/SpecShowcase/styles.module.css`.

`src/components/HomepageSearch/index.js` doesn't run its own search. It trims the query and navigates to the locale-aware search page:

```js
const navigateToSearch = (rawQuery) => {
  const trimmed = rawQuery.trim();
  const params = new URLSearchParams();
  if (trimmed) {
    params.set('q', trimmed);
  }
  const qs = params.toString();
  history.push(`${searchPath}${qs ? `?${qs}` : ''}`);
};
```

`searchPath` comes from `useBaseUrl('/search')`, so an English search goes to `/fuck-ecoflow/search` and a Ukrainian one to `/fuck-ecoflow/uk/search`. Five suggestion chips, such as "Case 02" and "60Ah", submit predefined queries, and Escape clears the input.

## Media: Git LFS, with rules

Images and video are the bulk of the repository. `.gitattributes` sends `*.png`, `*.jpg`, `*.jpeg`, `*.gif`, `*.webp`, `*.mp4`, `*.mov` and `*.pdf` to Git LFS. That rule was added in PR #40, so everything uploaded during the first three weeks went in as ordinary Git blobs.

Three scripts deal with media policy:

- `scripts/check-media-guardrails.mjs` blocks newly added local `.mp4` and `.mov` videos, because videos belong on Dropbox, and blocks new images above a size limit.
- `scripts/check-naming-conventions.mjs` requires lowercase kebab-case for new docs files and new directories, and rejects spaces, parentheses and UUID-only folders. Existing legacy directories can still receive new files.
- `scripts/optimize-doc-media.mjs` (`npm run optimize:media`, with `--dry-run`) uses Sharp on JPEG, PNG and WebP files under `docs/`. It considers files of at least 256 KiB, fits them within 1600 × 1600 pixels, uses quality 78 for JPEG and WebP, and keeps the original unless it saves at least 5%. It doesn't scan `static/`.

The media and naming checks only look at files a branch adds, copies or renames, so a repository with a long history can stop getting worse without fixing every old file at once.

The image size limit is still the one set in a web-UI edit on 2026-06-25:

```js
// Soft default: 200 MiB while legacy media is cleaned up; tighten via env in CI later.
const MAX_IMAGE_BYTES = Number(
  process.env.MAX_NEW_IMAGE_BYTES ?? 2 * 1024 * 1024 * 100,
);
```

CI doesn't override it, so in practice the image size guard remains ineffective. Optimization is a manual command.

The media audit in `docs/maintainers/unreferenced-media-audit.md` was refreshed on 2026-12-19 and keeps its June report below the new one. The new scan found 647 media files (156.40 MiB), of which 343 (74.32 MiB) appeared unreferenced, including 300 under `static/`. That's an inventory for review (#166), not an instruction to delete: some files are used by the root README or kept as archive material.

## The June 2026 cleanup: a 20-step plan

By late June the repo had all the problems of a raw export: duplicate pages, unstable file names, UUID folders, large media and a build that didn't pass. Issue #17, "Cursor clean up plan," broke the fix into a **20-step PR plan**:

1. **CI first.** Step 1 (#20) added a build workflow before fixing anything, so every later step had a red or green signal.
2. **Core routes.** Steps 2 to 4 added a homepage, `docs/intro.md` and a charging-station landing page.
3. **Structure.** Steps 5 to 11 added category metadata and a repository organization guide, normalized slugs, marked obvious duplicates as drafts and fixed duplicate routes.
4. **Media.** Later steps added optimization tooling (#38), optimized images, wrote the MP4 manifest (#39) and added LFS rules and guardrails (#40).

Most of the plan merged on 2026-06-24, together with gallery reorganizations, a move of `docs/images` into `static/img` (#52), and a move of loose notes into proper sections (#56). Each pull request was small and stated what was in scope, what it didn't touch and which commands passed. Issue #17 is still open.

## The image incidents

Media caused the most serious incidents in this repository.

**Placeholders from web-UI renames.** In June, some gallery renames in the web UI produced 2-byte files containing only a line break. Every one had the identical blob, and the pages looked fine in Markdown. PR #81 found them with a local build and restored 139 originals from Git history, resizing them to 1600 px at JPEG quality 78. It also fixed four PNGs where an LFS object itself contained another LFS pointer. One photo had no match in history; #86 replaced its reference with an explanatory HTML comment.

**Deploying pointers instead of images.** After #81 the local build was correct, but the live site showed 533 broken images across 70 pages. The publishing workflow had checked out the repository without LFS objects, and Docusaurus inlined the small pointer files as `data:` URIs. PR #82 enabled LFS for that workflow. PR #83 added the shared build image check, which verifies that every image in the built site is a real image. Unlike in November, the main `build.yml` now also sets `lfs: true`.

**Binaries that bypassed LFS.** 168 files matched the LFS patterns but had been committed as plain blobs. Git LFS reported them and Git considered the working tree modified. When the changelog and page-index bots both committed after the same push, the second bot's push was rejected, and its retry failed because `git pull --rebase` refused to run on a dirty tree. PR #92 used `git add --renormalize .` to convert those files without changing their content. Today `git lfs fsck --pointers` reports OK.

**An image report nobody could use.** `npm run check:images` once reported 136 missing image references, and 130 of them actually existed. It resolved `/img/...` against the filesystem root, didn't decode URL-encoded names, stopped at parentheses in file names, counted examples inside inline code and scanned `abs-dont-look-here/`. PR #93 fixed all five. Today `scripts/check-missing-images.mjs` resolves paths the way Docusaurus does and skips fenced code, inline code and HTML comments. It's report-only by default, but `.github/workflows/check-images.yml` runs it with `--strict`, which exits with 1 if anything is missing. It reports 0 missing references now.

**Quoted non-ASCII paths.** A fifth problem was fixed in #229 on 2026-12-21, when the helper scripts got unit tests. The media and naming checks read `git diff --name-status` without `-z`. With Git's default quoting, a new video with a Ukrainian name appeared with a closing quote after its extension, so the media check didn't recognize it as a video. Both scripts now parse NUL-separated `-z` output, and their tests force Git's default quoting to keep the fix in place.

## Walkthrough: adding a video to a bilingual page

PR #228, merged on 2026-12-21, shows the current flow. Issue #203 asked to add a video to the USB-to-XT60 adapter page.

1. **Two existing pages.** The English page is `docs/01-outsourcing-engineering/simple-products/usb-to-xt60/readme.md`. The Ukrainian version is a separate neighboring file, `usb-to-xt60.md`, rather than a pair in the locale manifest. The pull request changed both and gave them the same sections.
2. **External video.** The media check rejects new local videos, so the video stays on Dropbox. Both this page and the Lesnik page embed it with a `<video controls preload="metadata">` element pointing to the Dropbox raw URL, followed by an ordinary link to open the video. Issue #53, about the general approach to Dropbox videos, remains open.
3. **Readable layout.** The change added a short table of contents, grouped photos with shop links, replaced generic `image.png` alt text with descriptions, and kept every original sentence, link and image.
4. **Checks.** The pull request reported a passing build for both languages, plus naming, media, i18n and image checks. It also noted a pre-existing broken anchor and unrelated Prettier failures.
5. **After merge.** A push to `main` triggers `changelog.yml` to regenerate `CHANGELOG.md`, `docs-index.yml` to regenerate `docs/pages-index.md`, and `deploy.yml` to build the site with LFS objects and publish it.

The generated page index lists doc paths as plain text. PR #180 removed its row numbers, because adding one page renumbered every later row and made unrelated pull requests conflict. PR #210 then trimmed titles so the table passes the Markdown table lint rule. Regenerating the index on the current commit writes 152 entries and leaves the working tree clean.

## Local scripts and tests

`package.json` defines 21 npm scripts. Besides the standard Docusaurus commands (`start`, `build`, `serve`, `clear`, `swizzle`, `deploy`, `write-translations`, `write-heading-ids`), these are the ones a contributor uses most:

```bash
npm ci
npm run check:naming
npm run check:media
npm run check:images -- --strict
npm run check:i18n
node --test 'scripts/test/*.test.mjs'
npm run build
```

`npm run ci` chains only naming, media and the build. `npm test` runs only the naming and media checks; it doesn't run the unit tests, which are started directly with Node. The remaining scripts are `changelog`, `generate:docs-index`, `format`, `format:check`, `optimize:media` and `i18n:sync-uk`.

The unit tests live in seven `scripts/test/*.test.mjs` files. Their helper creates a temporary fixture for each test, so the tests don't modify the real content. Without installing dependencies, 47 of 52 tests passed and 5 were skipped because they need Sharp; none failed.

## CI: fifteen thin callers

All workflows in `.github/workflows/` call reusable workflows from [`LLazyEmail/documentation-actions`](https://github.com/LLazyEmail/documentation-actions). Every one of the 16 job references ends in **`@v2`**, the moving major-version tag. None calls `LLazyEmail/pr-rebase`, and none is pinned to a commit SHA. When I inspected the repository, `v2` pointed to `788fc99`, and the latest shared-library release was v2.21.1.

| Workflow file | When | Reusable workflow and purpose |
| --- | --- | --- |
| `build.yml` | PRs, `main` | `reusable-docs-ci`: build with LFS |
| `test-deploy.yml` | PRs to `main` | `reusable-test-deploy`: second build |
| `build-images.yml` | PRs | `reusable-image-check`: build with LFS and verify output images |
| `check-images.yml` | PRs touching `docs/` | `reusable-npm-script-check`: strict missing-image check |
| `media-guardrails.yml` | PRs touching media | `reusable-npm-check`: new media guardrails |
| `naming-conventions.yml` | PRs touching `docs/` | `reusable-npm-check`: new path names |
| `i18n.yml` | PRs touching site content or config, `main` | `reusable-npm-check` twice: translation checks and a separate Ukrainian build |
| `script-tests.yml` | PRs and `main` touching scripts or packages | `reusable-npm-check`: Node unit tests |
| `markdown-lint.yml` | PRs, `main` | `reusable-markdownlint` |
| `link-check.yml` | PRs, Mondays at 09:00 UTC (11:00 Kyiv time in winter) | `reusable-link-check`: Lychee |
| `star-request.yml` | PR opened | `reusable-star-request`: one comment |
| `changelog.yml` | Push to `main` | `reusable-changelog`: commit `CHANGELOG.md` |
| `docs-index.yml` | Push to `main` touching `docs/` | `reusable-docs-index`: commit `docs/pages-index.md` |
| `deploy.yml` | Push to `main` | `reusable-pages-deploy`: build with LFS and publish `build/` |
| `auto-rebase-prs.yml` | Every 6 hours | `reusable-auto-rebase`: update open pull requests |

The README's CI table lists only 13 of these workflows: it omits `i18n.yml` and `script-tests.yml`.

`check-images.yml` still uses the long name `reusable-npm-script-check.yml`, while `media-guardrails.yml`, `naming-conventions.yml`, `script-tests.yml` and both jobs in `i18n.yml` use the short alias `reusable-npm-check.yml`. The README says both names accept the same inputs.

A few design details matter:

- **Generated files have explicit rebase handling.** The auto-rebase caller names `docs/pages-index.md` as a generated path and gives it `node ./scripts/generate-docs-index.mjs` to regenerate it (#181). It labels conflicts `has-conflicts`, fails when conflicts are skipped, and labels failing checks `checks-failing`.
- **The generating bots avoid retriggering themselves.** `changelog.yml` ignores pushes that only change `CHANGELOG.md`, and the index generator is idempotent.
- **Some checks have narrower triggers.** `check-images.yml`, `markdown-lint.yml` and `link-check.yml` trigger on changes to `docs/**`, but not on changes confined to `i18n/**`. The Markdown lint and Lychee scans also list only `docs/` and root files. The source image checker itself does scan all Markdown folders, including `i18n/`; only its pull-request trigger is narrower. The separate Ukrainian build still checks Ukrainian links.

## Current open work and gaps

There are 27 open pull requests, #232 through #258. Eleven (#233–#243) turn photos into galleries, some in both languages. Fourteen (#244–#257) make existing notes easier to scan by adding headings, tables and link labels. The remaining two are a readability audit script (#232) and a draft plan for the next cycle (#258). Only #258 is a draft.

There are also 29 open issues. They include the thin-content report (#85), unreferenced media (#166), hiding unfinished pages from the sidebar (#57), Dropbox video display (#53), naming cleanup (#30), large MP4s (#15), and several decisions about moving or reorganizing pages (#102, #109, #178). Issue #152 tracks the optional `AUTO_REBASE_TOKEN` secret.

The main gaps on `main` today are:

- **Translation coverage.** Most pages are still shown in their original language in both locales, and five translations are waiting for review. The i18n check verifies structure, not whether a hand-written translation still matches later edits to its English page.
- **Outdated contributor documentation.** `README.md` and `AGENTS.md` say Node.js >= 26.13.1, while `package.json` and `.nvmrc` now require **26.15.1** after #231. Every workflow that sets a Node version uses **Node 24**. Both documents also describe `atherdon/fuck-ecoflow` as the LLazyEmail fork, although GitHub reports it as a repository that isn't a fork.
- **Media storage.** The image limit remains 200 MiB, and hundreds of media files await review. Four files under `docs/charging-station/Y-completed-cases/` have a `.bin` extension: the completed-cases page explains that they couldn't be decoded as images, so it links to them instead. They're stored as ordinary Git blobs because `.bin` has no LFS rule.
- **Uneven check coverage.** A pull request that changes only Ukrainian files doesn't trigger the Markdown linter, Lychee or the source image checker. Formatting isn't a CI job, and #228 reported existing formatting failures.

## Lessons learned

**A successful build doesn't mean a working site.** Placeholders, LFS pointers and inlined `data:` URIs all produced green builds and broken pages. The reliable check reads the built output and the actual image bytes.

**A noisy report is the same as no report.** The image checker became a useful gate only after its path resolution matched Docusaurus. Fixing the resolver was worth more than fixing any single image.

**Adding a language works incrementally.** Keeping the original notes in `docs/`, copying Ukrainian-only pages, and falling back to the original elsewhere let the bilingual site ship long before every page was translated. The language notice keeps that incompleteness visible to readers.

**Write the plan as small pull requests.** The June cleanup plan turned an overwhelming task into small, reviewable merges. The same approach now drives the gallery and readability changes, while redirects keep old links working.

If you document hardware from a phone, keep doing that. Just put checks for names, images and translations between your uploads and your readers.
