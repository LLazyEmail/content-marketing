---
title: "One Day, 120 Pull Requests: How awesome-newsletters Became a Website With an API"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [awesome-list, docusaurus, github-actions, newsletters, open-source]
series: repo-series
repo: https://github.com/LLazyEmail/awesome-newsletters
---

# One Day, 120 Pull Requests: How awesome-newsletters Became a Website With an API

*Part of a series on the repositories behind LLazyEmail. This one is about a curated list that sat almost untouched for four years, then turned into a Docusaurus site, a JSON catalog and a set of CI checks in one long day of small pull requests.*

---

## The hook: a list that was really a notebook

[awesome-newsletters](https://github.com/LLazyEmail/awesome-newsletters) began on 11 August 2021 as a place to dump links. The first commits are telling: `Initial commit`, `Create content.md`, a file called `стафф` ("stuff" in Ukrainian), one called `pln`, then `Create lesson2`. It was a notebook for a course on newsletters, kept in a GitHub repo because that is where the author already lived.

The git history shows the shape of the next four years. There are 14 commits in August 2021, a handful each month until January 2022, one in May 2022, and nine in July 2022, including the only outside contribution of that era ([#2](https://github.com/LLazyEmail/awesome-newsletters/pull/2), "Update content.md"). Then nothing until 29 October 2026.

On 29 October 2026, 120 pull requests were opened in a single day. By the end of the month the repository had a structured README, a Docusaurus site on GitHub Pages, a tagged JSON catalog of every link, a glossary, profiles of famous newsletters, and twelve CI workflows, all of them thin callers of a shared workflow repository. Of the 344 commits on `main` today, 302 landed in the last 90 days. This article describes `main` as of 29 December 2026 ([`0cc002d`](https://github.com/LLazyEmail/awesome-newsletters/commit/0cc002d5041550af2416de98bbe283ed97128747)).

This article explains how that conversion works and why it was done in so many small pieces. If you maintain an awesome list, most of it transfers directly.

## What it is, and why it exists

The README describes the project in one line: "A curated collection of newsletter directories, articles, tools, templates, and related resources for building and growing email newsletters."

It is the sister list of [awesome-email-marketing](https://github.com/LLazyEmail/awesome-email-marketing), which has 125 stars and its own article in this series. awesome-newsletters is narrower. It is about the craft of running a newsletter: finding examples to study, growing a list, making money, picking a platform and keeping deliverability healthy. The README is careful to point at the unrelated [zudochkin/awesome-newsletters](https://github.com/zudochkin/awesome-newsletters) as a "related awesome list, not a duplicate of this repo's focus on newsletter craft/resources", because that one is a directory of developer newsletters to subscribe to.

Today the repository has three layers:

1. **The README**, the canonical list: 24 top-level sections and 131 bulleted links on `main`, from "Newsletter directories & roundups" to "Newsletter platforms", followed by an "Automation and reports" section ([#134](https://github.com/LLazyEmail/awesome-newsletters/pull/134)).
2. **`notes/`**, the original scratch files (course planning, Demand Curve notes, Sendy ops notes), moved out of the root in [#6](https://github.com/LLazyEmail/awesome-newsletters/pull/6) and kept rather than deleted.
3. **`website/`**, a Docusaurus 3.10.2 site published at [llazyemail.github.io/awesome-newsletters](https://llazyemail.github.io/awesome-newsletters/), with generated docs pages, an Explore page and a small static JSON API.

The rule that holds the three together is written in `AGENTS.md`: "Keep all existing list entries. Restructure, fix formatting, or annotate — do not delete wholesale." Nothing in this repository is thrown away. Broken links get a note, old scratch files move to `notes/`, and stale entries are labelled as historical. The same file now describes where the generators and their JSON output live and tells agents to fix a wrong JSON entry in its generator, not only in the output.

## Architecture: one source, many outputs

The design has a single idea: **the README is the source of truth, and everything else is generated from it.**

```text
README.md ──────────────┐
                        ├─ generate-docs-from-readme.mjs ─> website/docs/*.md
                        ├─ generate-catalog.mjs ─────────> src/data/catalog.json
                        │                                   static/api/v1/catalog.json
                        └─ generate-metrics.mjs ─────────> static/api/v1/metrics.json
website/docs/notable-newsletters/*.md
                        └─ generate-notable-newsletters.mjs ─> static/api/v1/notable-newsletters.json
website/docs/**         └─ generate-docs-index.mjs ──────> docs/pages-index.md
git history             └─ generate-changelog.mjs ───────> CHANGELOG.md, src/data/changelog.json
```

Each generator is a short Node script with no dependencies beyond the standard library. The six scripts in `website/scripts/` add up to 437 lines. The four README checks in the root `scripts/` folder are 302 more.

On the CI side, there is very little logic in the repository itself. Eleven of the fourteen files in `.github/workflows/` are callers of reusable workflows in [LLazyEmail/documentation-actions](https://github.com/LLazyEmail/documentation-actions) (DA), which has its own article in this series. A twelfth, auto-rebase, calls [LLazyEmail/pr-rebase](https://github.com/LLazyEmail/pr-rebase). The remaining two run local unit tests and a table-of-contents check. For the shared callers, the repository decides *what* to run and with which inputs. The shared repositories decide *how*.

## How it works, step by step

### Step 1: the README is parsed by section

`generate-docs-from-readme.mjs` splits the README on second-level headings with a single regular expression, `readme.split(/^(## .+)$/m)`, and builds a map from heading title to body. A `MAPPING` table then says which README section becomes which docs page:

```js
const MAPPING = [
  ['Newsletter directories & roundups', 'directories.md', 'Newsletter directories'],
  ['Great articles to read', 'articles.md', 'Great articles'],
  ['Demand Curve & growth tactics', 'growth.md', 'Demand Curve & growth'],
  ['Building a list', 'list-building.md', 'Building a list'],
  ['Monetization', 'monetization.md', 'Monetization'],
  ['Templates & HTML email', 'templates.md', 'Templates & HTML email'],
  ['GitHub repositories', 'github-repos.md', 'GitHub repositories'],
  ['Ops, deliverability & Sendy notes', 'ops.md', 'Ops & deliverability'],
  ['Compliance & privacy', 'compliance.md', 'Compliance & privacy'],
  ['Careers & jobs', 'careers.md', 'Careers & jobs'],
  ['Writer & editing tools', 'writer-tools.md', 'Writer & editing tools'],
  ['Referral & growth tools', 'referral-tools.md', 'Referral & growth tools'],
  ['Arthur Tkachenko articles', 'arthur-articles.md', 'Arthur Tkachenko articles'],
  ['Course / lesson scratch notes', 'course-notes.md', 'Course notes'],
  ['Link health', 'link-health.md', 'Link health'],
  ['Newsletters to study', 'newsletters-to-study.md', 'Newsletters to study'],
  ['Newsletter analytics & metrics', 'analytics.md', 'Analytics & metrics'],
];
```

That is 17 mirrored pages. The site started with nine; [#139](https://github.com/LLazyEmail/awesome-newsletters/pull/139) added the other eight, such as compliance, careers, link health and analytics. The same change added `rewriteRepoLinks`, which turns selected repository links like `./CONTRIBUTING.md` into GitHub URLs and one README anchor into a link to the corresponding docs page. The `newsletters-to-study.md` page also gets a footer linking to the longer profiles.

This runs as the `prestart` and `prebuild` npm scripts, so a contributor who only edits the README still gets an up-to-date docs site. They never have to copy a link into two places. `prebuild` also regenerates the metrics, and Docusaurus is configured with `onBrokenLinks: 'throw'`, so a broken internal link fails the build.

The trade-off is that the mapping is keyed by heading text. Rename "Monetization" to "Making money" in the README and that docs page stops updating with only a console warning. If fewer than five mapped sections are found, the script leaves all of the docs unchanged. That is acceptable for a list with one main maintainer, and it is the kind of coupling the [awesome-email-marketing article](./awesome-email-marketing.md) describes fixing with a check-sync job.

### Step 2: every link becomes a catalog item

`generate-catalog.mjs` reads the README and nine docs pages, and runs one regular expression over each line:

```js
const ITEM_RE =
  /^\s*[-*]\s+(?:[^\[]*?\s)?\[([^\]]+)\]\(([^)]+)\)(?:\s*[-–—:]\s*(.+))?/;
```

That matches a bullet, an optional prefix, a Markdown link and an optional description after a dash or colon. Badges from `img.shields.io` and `awesome.re` are skipped. Each match becomes an item with an `id` (a slug of the name), `name`, `url`, `description`, the `section` it came from, the docs page to link back to, and a list of tags.

Tags come from two places. Each source file has base tags (the directories page adds `directory`, the ops page adds `ops` and `deliverability`). Then a small list of keyword rules adds more:

```js
const TAG_RULES = [
  {tag: 'directory', pattern: /directory|roundup|best newsletter|list of/i},
  {tag: 'growth', pattern: /growth|demand curve|subscriber|referral/i},
  {tag: 'monetization', pattern: /monetiz|sponsor|affiliate|paid/i},
  {tag: 'templates', pattern: /template|html email|mjml|maizzle/i},
  {tag: 'github', pattern: /github\.com/i},
  {tag: 'platform', pattern: /substack|beehiiv|ghost|buttondown|convertkit|kit\.com/i},
  {tag: 'analytics', pattern: /analytics|benchmark|metric|open rate/i},
  {tag: 'deliverability', pattern: /deliverability|dkim|spf|dmarc|spam/i},
];
```

There is no machine learning and no hand-tagging. A link to a Substack growth article gets `platform` and `growth` because the words are there. One more detail is worth noticing: descriptions have warning annotations stripped (`replace(/\s*—\s*⚠️.*$/, '')`), so a README note like "⚠️ 404 when checked 2026-10-29" helps a human reader but does not leak into the API.

The output goes to two places at once: `src/data/catalog.json`, which the site imports at build time, and `static/api/v1/catalog.json`, which is served as a public file. The committed catalog on `main` has 226 items and 12 tags. Links from the newer mirrored pages enter the catalog only once, through the README, because the catalog still reads the original nine docs pages directly.

### Step 3: the Explore page filters the catalog in the browser

`src/pages/explore.tsx` is 26 lines. It renders a heading, a link to the JSON API and a `ResourceFilter` component. `ResourceFilter` imports the catalog JSON directly, keeps a search query and a set of selected tags in React state, and filters with `useMemo`. Tag filtering is an AND: an item must have every selected tag. Clicking `growth` and then `platform` narrows the list to growth resources about platforms.

There is no server, no search index and no API call. The whole catalog ships with the page. For a few hundred links that is the right choice. For a few thousand it would not be. The component renders the first 100 matches, and the counter below the search box says "N results of 226 · showing 100" when more remain. Another button shows the next 100, and "Show all" renders every match. Changing the search or the tags resets the view to the first 100. Before [#138](https://github.com/LLazyEmail/awesome-newsletters/pull/138), the page silently capped its output at 200 items with `filtered.slice(0, 200)`.

The site also has full-text search across the docs through `@easyops-cn/docusaurus-search-local`, added in [#37](https://github.com/LLazyEmail/awesome-newsletters/pull/37). Explore is for browsing by tag, and search is for finding a word.

### Step 4: profiles of newsletters worth studying

The `website/docs/notable-newsletters/` folder holds 14 short profiles of newsletters such as TLDR, Stratechery, Morning Brew, Lenny's Newsletter and JavaScript Weekly, plus an overview page. Each profile has rich front matter:

```yaml
title: "TLDR"
slug: /notable-newsletters/tldr
category: notable-newsletters
source:
  name: TLDR
  homepage: https://tldr.tech/
  topic: tech
seo:
  title: "TLDR | Notable Newsletters"
  canonical_path: "/docs/notable-newsletters/tldr"
```

`generate-notable-newsletters.mjs` walks that folder, parses the front matter with a small hand-written parser (it supports exactly one level of nesting, enough for `source.*` and `seo.*`), and writes `static/api/v1/notable-newsletters.json` with a `count` and a `byTopic` breakdown.

The script skips `index.md`, `overview.md` and `_SOURCE_TEMPLATE.md`, so the API contains exactly those 14 profiles. It used to include `overview` as a fifteenth "newsletter", because the overview page was not in the skip list. [#138](https://github.com/LLazyEmail/awesome-newsletters/pull/138) added `overview.md` to that list.

Each profile came in as its own pull request ([#69](https://github.com/LLazyEmail/awesome-newsletters/pull/69) to [#80](https://github.com/LLazyEmail/awesome-newsletters/pull/80)), and [#105](https://github.com/LLazyEmail/awesome-newsletters/pull/105) added an issue form so readers can suggest new ones.

### Step 5: checks on every pull request

Three shared checks look at the README itself. All three are configured through DA's `reusable-awesome-checks.yml` with a different `checks:` input:

- **Entry format** (`entry-format-mode: fail`). Every link bullet must parse as `- [Title](https://url)`, optionally followed by a description. Empty titles and non-HTTP URLs are errors. Bullets that look like links but fail to parse are warnings. This is the only one of the four README checks that fails by default.
- **Duplicate links** (`duplicate-mode: warn`). The same URL twice in the README is reported, not rejected.
- **Sorted sections** (`sorted-mode: warn`). Entries inside a section should be alphabetical. This also only warns.

The repository still contains the original local versions of these scripts in `scripts/`, from [#32](https://github.com/LLazyEmail/awesome-newsletters/pull/32), [#33](https://github.com/LLazyEmail/awesome-newsletters/pull/33) and [#34](https://github.com/LLazyEmail/awesome-newsletters/pull/34). They were written here first, then adopted into DA in [#118](https://github.com/LLazyEmail/awesome-newsletters/pull/118) to [#120](https://github.com/LLazyEmail/awesome-newsletters/pull/120). The local duplicate checker now matches the URL scheme case-insensitively, so `HTTPS://` links count too.

A fourth workflow, `docs-ci.yml`, runs markdownlint, the lychee link checker and a test build of the site, and also runs every Monday at 09:00 UTC. It replaced three separate workflow files in [#130](https://github.com/LLazyEmail/awesome-newsletters/pull/130). A fifth, `build-images.yml`, builds the site and fails if any page references a local image that is not in the build output ([#131](https://github.com/LLazyEmail/awesome-newsletters/pull/131)).

Two more workflows arrived on 27 December 2026 and run their own steps on Node 20. `readme-toc-check.yml` ([#149](https://github.com/LLazyEmail/awesome-newsletters/pull/149)) compares the README table of contents with its second- and third-level headings. It reports missing entries, unknown anchors, duplicate entries, different link text and entries out of order. It is report-only in CI; passing `--strict` locally turns those findings into a failing exit code. Today it finds three headings missing from the table of contents: "Link health" and the two subsections of "Automation and reports".

`script-tests.yml` ([#148](https://github.com/LLazyEmail/awesome-newsletters/pull/148)) runs the unit tests for the README checks and the website generators with Node's built-in `node:test`. Each of those tests runs the real script against a throwaway copy of the repository layout, so the working tree stays untouched. That suite has 28 tests, and the table-of-contents workflow runs 15 more. All 43 pass. The script-tests workflow triggers only on changes to scripts, tests and `website/package.json`, not on ordinary README edits.

### Step 6: after merge, robots commit to main

When a pull request merges, up to four workflows can commit generated files back to `main`:

- `changelog.yml` regenerates `CHANGELOG.md` and the site's `changelog.json`.
- `catalog-api.yml` regenerates the catalog and `metrics.json` together, in the same commit, when the README, docs or either generator change.
- `notable-newsletters-api.yml` regenerates the profiles API.
- `docs-index.yml` regenerates `docs/pages-index.md`, a list of every page.

You can see this in the history. Commit `82839d7` merged [#132](https://github.com/LLazyEmail/awesome-newsletters/pull/132), a new entry from an outside contributor. It was followed by `915d78d chore(api): regenerate newsletter catalog JSON` and `85a71cb chore(changelog): regenerate after merged pull request`.

Finally, `deploy.yml` builds the site and publishes it to GitHub Pages, and two housekeeping workflows run on their own: `auto-rebase-prs.yml` every six hours, and `star-request.yml` on each newly opened pull request. Since [#153](https://github.com/LLazyEmail/awesome-newsletters/pull/153), auto-rebase uses `LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml@v1`. It labels conflicting pull requests `has-conflicts`, fails the run when it skips a conflicting one, and labels pull requests with failing checks `checks-failing`, behavior added in [#144](https://github.com/LLazyEmail/awesome-newsletters/pull/144).

## Real examples from the history

### The big day

The 120 pull requests opened on 29 October 2026 follow a deliberate order. Read by number, they tell the story:

- **#4 to #14: hygiene.** MIT license, a README restructured with a table of contents and titled links, scratch files moved into `notes/`, alphabetized sections, broken links annotated, `CONTRIBUTING.md`, PR and issue templates, `AGENTS.md`, badges, Renovate and `.gitignore`.
- **#15 to #23: CI and the site.** markdownlint, lychee, star requests, auto-rebase, a Docusaurus 3.10 scaffold, docs filled from the README, Pages deploy, test deploy and changelog.
- **#24 to #35: community files and checks.** CODEOWNERS, FUNDING, SECURITY, a Code of Conduct, issue forms, and the three README checks.
- **#36 to #109: features and content.** Homepage sections, search, SEO metadata, a glossary, the profiles, guides, a metrics strip, the catalog and Explore.
- **#110 to #120: adoption.** Each local workflow is replaced by a DA caller, one PR per workflow.

Small PRs are easy to review, but they collide. Ten PRs that each add one README section all touch the table of contents, and five website PRs all edit `docusaurus.config.ts`. The repository's answer was **combining PRs**. [#121](https://github.com/LLazyEmail/awesome-newsletters/pull/121) "Combines README changes from overlapping PRs onto current `main` so they stop conflicting on the same file", folding in eight section PRs (#46 and #92 to #97, plus #57). [#122](https://github.com/LLazyEmail/awesome-newsletters/pull/122) did the same for ten website PRs that "fight over `catalog.json`, `ResourceFilter`, `explore.tsx`, `package.json`, and `docusaurus.config.ts`". The originals were closed, which is why 26 of the 132 pull requests showed as closed rather than merged when this article was first written in November 2026 (today there are 148 pull requests, 27 of them closed without merging). Both combined PRs state the same promise: "All section content is preserved; no entries dropped."

[#123](https://github.com/LLazyEmail/awesome-newsletters/pull/123) then added `MERGE_ORDER.md`, a checklist that groups the remaining PRs ("Notable newsletter profiles (independent docs)... Safe in any order within this group") so that a human could merge 100 PRs in a sensible order without thinking about each one.

### The first day after: three failures

The day after, three things broke on `main`, and each fix is a small lesson.

**The changelog refused to run.** [#124](https://github.com/LLazyEmail/awesome-newsletters/pull/124) quotes the error: "Refusing to run: in-repo config … sets unsafe options: "output" is absolute or escapes the repository". The `.auto-changelog` config wrote to `../CHANGELOG.md`, outside the `website/` folder, and the shared changelog workflow treats that as unsafe. The fix moved `--output ../CHANGELOG.md` onto the command line, where it is an explicit choice by the caller.

**Robots raced each other.** After a burst of merges, `Update catalog API` failed with "failed to push some refs … non-fast-forward", because several workflows were committing generated files to `main` at the same moment. [#125](https://github.com/LLazyEmail/awesome-newsletters/pull/125) added a retry: on rejection, `git pull --rebase origin main` and try again, up to five times. That logic later moved into DA, whose shared catalog workflow now pushes through a `git-push-retry` action. In the current caller files you only see a `concurrency-group:` input.

**Deploy failed before it started.** [#127](https://github.com/LLazyEmail/awesome-newsletters/pull/127) traced a `startup_failure` with no jobs to a GitHub rule: "The nested job `deploy-peaceiris` is requesting `contents: write`, but is only allowed `contents: read`". The shared deploy workflow contained an alternative deploy job that this site never uses, but GitHub checks permissions for every job, even skipped ones. The caller was given `contents: write`, and a comment explained why it can return to `contents: read` once DA drops the demand. The `contents: write` permission is still in `deploy.yml` today, although [#140](https://github.com/LLazyEmail/awesome-newsletters/pull/140) removed the comment when it switched the caller to the short `reusable-pages-deploy.yml` name.

### Pinning, then bumping

At first the callers used `@main` of DA, which meant every DA merge changed this repository's CI immediately. [#126](https://github.com/LLazyEmail/awesome-newsletters/pull/126) pinned them to the floating `@v1` tag (then v1.1.1), so DA changes arrive only through releases. [#133](https://github.com/LLazyEmail/awesome-newsletters/pull/133) moved every caller to `@v2` on 17 November 2026, after DA's 2.0.0 release. That release introduced short-name aliases while keeping the long names supported until v3. [#140](https://github.com/LLazyEmail/awesome-newsletters/pull/140), [#141](https://github.com/LLazyEmail/awesome-newsletters/pull/141) and [#142](https://github.com/LLazyEmail/awesome-newsletters/pull/142) then switched callers to short aliases where they existed: deploy, image checks, the three README checks and, at the time, auto-rebase. On 27 December 2026, [#153](https://github.com/LLazyEmail/awesome-newsletters/pull/153) moved auto-rebase out of DA and into [LLazyEmail/pr-rebase](https://github.com/LLazyEmail/pr-rebase) at `@v1`.

### The image check that checked nothing

[#131](https://github.com/LLazyEmail/awesome-newsletters/pull/131) is a nice example of honest reporting. It added the shared built-image check, and the PR body notes a caveat: "The current released checker only extracts quoted HTML attributes. Docusaurus minifies many `src` attributes without quotes, so the stock run checked zero local references despite finding HTML files." A check that passes because it found nothing to check is worse than no check, because it builds false confidence. The PR shipped the caller anyway, recorded a separate local audit that found zero broken images, and pointed the fix at the shared checker instead of copying a scanner into this repository.

## Design decisions and trade-offs

**README first, generated docs second.** Contributors edit one Markdown file, the format GitHub's awesome-list culture expects. The price is that docs pages are partly derived, so a hand edit to `website/docs/growth.md` can be overwritten by the next build. The `notable-newsletters/` and `guides/` folders are hand-written. The mirrored pages are not.

**Warn, don't block, on taste.** Of the README checks, only entry format fails a PR by default, and the table-of-contents check only fails when run with `--strict`. Duplicates and alphabetical order are warnings, and link checking was softened to "summary-only (no hard fail)" in [#35](https://github.com/LLazyEmail/awesome-newsletters/pull/35), because "Annotated 404s and flaky externals no longer hard-fail PRs." For a list built from the open web, a dead third-party page should not stop a newcomer's first contribution.

**Static JSON instead of a backend.** The "API" is four JSON files in `static/api/v1/`, regenerated by CI and served by GitHub Pages. They are versioned by path, cached by the CDN and free. They cannot be queried, but at this size they can be downloaded whole.

**Regex tagging over manual tagging.** Keyword rules are cheap and predictable, and they never get out of date with the README. They can also be wrong: a "paid" in a description makes an item `monetization` whether or not it is about money. For browsing, that error rate is tolerable.

**Thin callers, shared logic.** Each workflow file is 13 to 64 lines. Twelve call shared workflows, mostly with inputs, and two run local scripts directly. Most of the logic lives in DA and pr-rebase, which serve several repositories. The cost is a two-step change: fix the shared repository, release, then bump the caller. The benefit is that a fix like the push-retry is written once.

**Keep everything.** Instead of deleting old links, the README annotates them ("Inc magazine picks from 2020 (historical snapshot)", "⚠️ 404 when checked 2026-10-29"). Instead of deleting scratch notes, it moves them to `notes/`. An awesome list is partly a record of what the field looked like, and deleting history makes it less useful.

## How to use it or contribute

**Read it.** Browse the README on GitHub, or use the site's Explore page to filter by tag.

**Use the data.** Fetch `https://llazyemail.github.io/awesome-newsletters/api/v1/catalog.json` for every link with its tags. `notable-newsletters.json` and `glossary.json` sit next to it.

**Add a resource.** Edit `README.md`, put the link in the right section in alphabetical order, use the `- [Title](https://url) — short description` format, and open a pull request. The entry-format check will tell you if the line does not parse. The [contributor and CI guide](https://github.com/LLazyEmail/awesome-newsletters/blob/main/docs/CI.md) ([#147](https://github.com/LLazyEmail/awesome-newsletters/pull/147)) lists the checks, the README-to-docs mapping and the workflows; contributors usually update the matching generated docs page in the same pull request, while CI refreshes the JSON files after merge. [#132](https://github.com/LLazyEmail/awesome-newsletters/pull/132), which added "They Sent It", is a good model: one line in the right place.

**Suggest without code.** The issue templates include forms to submit a newsletter, suggest a notable-newsletter profile, add a resource or report a broken link.

**Run the site locally.**

```bash
git clone https://github.com/LLazyEmail/awesome-newsletters
cd awesome-newsletters
node scripts/check-readme-toc.mjs
node --test tests/readme-toc/check-readme-toc.test.mjs
cd website
npm ci
npm run test:scripts
npm run generate:catalog
npm start          # runs generate-docs-from-readme first
```

## Lessons learned

1. **A notebook can become a product without losing the notebook.** Moving scratch files into `notes/` kept four years of context and cleaned up the root.
2. **One source of truth beats sync scripts that copy both ways.** Contributors only touch the README. Machines do the copying.
3. **Many small PRs need a merge plan.** 120 PRs in a day is reviewable only with combining PRs for shared files and a written merge order.
4. **Robots that commit to `main` need to expect each other.** Four generators reacting to one merge will race. Retries and concurrency groups are not optional.
5. **Pin shared CI to a release tag.** `@main` means someone else's merge can break your deploy.
6. **Check your checks.** An image check that scanned zero images passed. Count what a check looked at, not just what it found.
7. **Be lenient about taste and strict about structure.** Sorting and duplicates warn. Unparseable entries fail.

## What's next

Earlier versions of the site had three small data bugs: an overview page counted as a newsletter, an Explore page capped at 200 results, and a metrics file stuck at its 29 October 2026 version with 113 README links. [#138](https://github.com/LLazyEmail/awesome-newsletters/pull/138) fixed all three. The committed `metrics.json`, last generated on 28 November 2026, now reports 141 HTTP(S) links in the README (it counts every such link, not only bullets) and 47 docs files. The tracking issues [#135](https://github.com/LLazyEmail/awesome-newsletters/issues/135), [#136](https://github.com/LLazyEmail/awesome-newsletters/issues/136) and [#137](https://github.com/LLazyEmail/awesome-newsletters/issues/137) are still open and can be closed.

The open work visible in the repository today:

- **Review five open pull requests.** Four come from forks and propose new resources: [#145](https://github.com/LLazyEmail/awesome-newsletters/pull/145) (MAILALO Clean guide), [#146](https://github.com/LLazyEmail/awesome-newsletters/pull/146) (Awesome Lead Magnet Ebooks), [#151](https://github.com/LLazyEmail/awesome-newsletters/pull/151) (Mailcheck and DMARC-Check) and [#152](https://github.com/LLazyEmail/awesome-newsletters/pull/152) (an affiliate commission calculator widget). The fifth, draft [#154](https://github.com/LLazyEmail/awesome-newsletters/pull/154), adds a next-cycle execution plan without changing code, workflows or the list.
- **Run the held checks.** CI on #146, #151 and #152 is waiting for a maintainer to approve workflow runs. On #145, the Docusaurus build passed, but Docs CI failed when the step that posts a comment with the build results got a 403 on the fork pull request.
- **Merge in an agreed order.** The plan in [#154](https://github.com/LLazyEmail/awesome-newsletters/pull/154) proposes #146, #152, #151, then #145. The last two insert entries at the same place in `README.md` and `website/docs/ops.md`, so the second one will need a resolution that keeps both.
- **Restore automatic rebasing.** All four scheduled auto-rebase runs from 27 to 28 December 2026 failed. Updating #145, #146 and #152 would change `.github/workflows/auto-rebase-prs.yml`, and GitHub refused because the token lacks `workflows` permission. [#143](https://github.com/LLazyEmail/awesome-newsletters/issues/143) tracks adding an `AUTO_REBASE_TOKEN` secret.
- **Tidy the remaining warnings and docs.** Add the three missing table-of-contents entries, then consider making that check strict, and update the outdated list of workflows in `AGENTS.md`. Decide whether to add the B2B sponsorship pricing research suggested in [#150](https://github.com/LLazyEmail/awesome-newsletters/issues/150).
- **Grow the structured data layer.** `src/data/entries/directories.yaml` from [#98](https://github.com/LLazyEmail/awesome-newsletters/pull/98) is a seed for keeping entries as YAML and generating Markdown from it, "same idea as AEM's data + generator pipeline". Only directories exist so far.
- **Refresh the metrics file.** `metrics.json` was last committed on 29 October 2026 and still reports 113 README links. The README now has 131.

If you want to see how a link list grows into a small static product, this repository is a compact example: ten short scripts, fourteen workflows, and a README that is still just a README.
