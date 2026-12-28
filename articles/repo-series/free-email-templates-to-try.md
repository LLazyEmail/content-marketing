---
title: "Sixty-Four Templates, One Script: How free-email-templates-to-try Became LLazyEmail's Live Template Gallery"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [email, html-email, docusaurus, github-pages, nodejs]
series: repo-series
repo: https://github.com/LLazyEmail/free-email-templates-to-try
---

# Sixty-Four Templates, One Script: How free-email-templates-to-try Became LLazyEmail's Live Template Gallery

*Part of a series on the repositories behind LLazyEmail. The articles on [generate-template](./generate-template.md), [render-template](./render-template.md) and [template-runtime-display](./template-runtime-display.md) explain how we produce emails. This one is about where people look at them: a five-year-old folder of collected HTML emails that became the flagship live gallery of the project.*

---

## The hook: a folder of emails that nobody could browse

For most of its life, [free-email-templates-to-try](https://github.com/LLazyEmail/free-email-templates-to-try) was exactly what its history looks like: a place to drop files. The first commit is from 31 August 2021 ("Initial commit"). After that came dozens of "Add files via upload" commits, a few renames (on 28 September 2021, `amazon.txt`, `google.txt`, `stripe.txt` and others became `.html`), and some folder reshuffling. Of the 65 commits on `main`, 44 are from 2021, 13 from 2022, 3 from 2023 and 5 from 2026.

The README is honest about what the collection is: "we didnt own or create those templates. all credits goes to developers/companies that created them and shared for free. Can be outdated or work not ideally." Below that note it lists sources such as Designmodo, derekpunsalan's responsive-email, Unlayer, a CodePen collection, Really Good Emails and Benchmark Email, then shows nine screenshots and links to eleven of my HackerNoon articles.

That is useful as a bookmark list. It is not a gallery. To see a template you had to open GitHub, find the right folder, and either read raw HTML or download a zip. On 27 November 2026, pull request [#11](https://github.com/LLazyEmail/free-email-templates-to-try/pull/11) changed that with one script and a Docusaurus site. On 11 December 2026 the roadmap issue [#17](https://github.com/LLazyEmail/free-email-templates-to-try/issues/17) recorded the decision: "The gallery in this repo is the flagship."

This article explains how that gallery works, from the folders on disk to the page on GitHub Pages, and what is still waiting in seven open draft pull requests.

## What it is, and why it exists

Today the repository is two things in one tree:

1. **A collection of third-party email templates.** `git ls-files` lists 198 tracked files: 45 HTML files, 25 zip archives, images, a few readmes, and the site tooling. The catalog shows 64 of them as templates: 39 HTML and 25 zip, grouped into 8 categories.
2. **A Docusaurus 3 site** that lists every template by category, lets you open each HTML template in the browser, download each zip, and jump to the source file on GitHub. It is live at [llazyemail.github.io/free-email-templates-to-try](https://llazyemail.github.io/free-email-templates-to-try/).

The "why" is in #17. The organization had accumulated many email-template repositories, and the roadmap's goal is to "turn the scattered email-template repos in LLazyEmail into one project that moves forward." The flagship of that project is this gallery, "with a section of emails rendered by our own `generate-template` pipeline." So the repository has two jobs: show the collected free templates well, and later show what our own pipeline produces next to them.

The decisions recorded in #17 on 11 December 2026 include: GitHub Pages enabled and the deploy green; this gallery is the flagship; `nomoretogo_email_template` is a test fixture for the generator, not an archive candidate; rendered emails are published to a `gallery-data` branch of `_playing_with_lit`, not as a release asset. A comment the same evening spells out the mechanism: CI pushes the rendered HTML plus `manifest.json` to `gallery-data`, and "the gallery (free-email-templates-to-try) reads from that branch."

## A short history

| Date | What happened |
| --- | --- |
| 31 Aug 2021 | First commits: "Initial commit", "Update README.md", "updating code". |
| Sep–Dec 2021 | Templates uploaded, `.txt` files renamed to `.html`, folders reorganized, screenshots added to `images/`. |
| 2022 | More uploads (Ecommerce, Aillea) and README edits. Seven contributor PRs (#2–#8) that delete files are closed without merging. |
| 11 Mar 2023 | Last uploads of that era. Issue [#9](https://github.com/LLazyEmail/free-email-templates-to-try/issues/9) ("jobboards") is opened the day before. |
| 4 Apr 2026 | [#10](https://github.com/LLazyEmail/free-email-templates-to-try/pull/10): five `placehold.it` image URLs in `08 Ecommerce/email-template-mailchimp.html` move to `placehold.co`. |
| 27 Nov 2026 | [#11](https://github.com/LLazyEmail/free-email-templates-to-try/pull/11) adds the Docusaurus site and `scripts/build-catalog.mjs`. Merged at `9bdcc0b`, which is still the tip of `main`. |
| 11 Dec 2026 | Roadmap #17 and issues #12–#16 opened; draft PRs #18–#22 opened the same evening. |
| 29 Dec 2026 | Draft PRs [#23](https://github.com/LLazyEmail/free-email-templates-to-try/pull/23) (next-cycle execution plan) and [#24](https://github.com/LLazyEmail/free-email-templates-to-try/pull/24) (shared auto-rebase workflow) opened. |

One detail from #11's description matters for anyone reading the history: "No template files are moved or changed." The site was added around the collection, not on top of a reorganization.

## The collection

The top level mixes two kinds of folders.

**Numbered category folders** become catalog categories. The leading number is stripped for the page title:

| Folder | Catalog page | Templates |
| --- | --- | --- |
| `01 Food & Recipes/` | Food & Recipes | 6 |
| `02 Startups/` | Startups | 6 |
| `04 Lifestyle/` | Lifestyle | 1 |
| `05 Vouchful/` | Vouchful | 1 |
| `07 Unfiltered/` | Unfiltered | 15 |
| `08 Ecommerce/` | Ecommerce | 5 |
| `09 Billing/` | Billing | 5 |
| everything else at the root | Miscellaneous | 25 |

There is no `03` or `06` folder on `main`. The numbering has gaps, and the script does not care, because it only checks that a top-level directory name starts with digits followed by a space.

**Everything else at the root** goes under Miscellaneous: `chess/`, `dispatch/` (nine transactional emails: confirm, invite, invoice, ping, progress, reignite, survey, upsell, welcome), `jobboards/` (three Beefree zip archives), `responsive-email-master/`, `get-early-access-to-mulan/`, `happy-birthday-to-youuu/`, two loose HTML files (`grammarly-blackfriday.html`, `remarkable.html`) and six loose zip archives.

The templates come in a few shapes:

- **Single HTML files**, such as `09 Billing/amazon.html` or `04 Lifestyle/luxuryDaily.html`.
- **Folders with `index.html` and local images**, such as `01 Food & Recipes/food/`, which has an `images/` folder with 14 files. `food/index.html` references 13 local images and no remote ones, so copying the whole folder matters.
- **CodePen exports** with `README.markdown`, `license.txt`, `src/index.html` and `dist/index.html`. `get-early-access-to-mulan/README.markdown` says "A Pen created on CodePen.io" and links the original pen by Really Good Emails. The `dist/` file is the `src/` file wrapped in a full HTML document with a title and body, which is why the catalog prefers `dist/`.
- **Zip archives.** The 15 zips in `07 Unfiltered/` are CodePen-style exports with the same `README.markdown`, `license.txt`, `src/` and `dist/` layout. Six root zips (`brewery.zip`, `recipes.zip`, `publication.zip` and others) contain an HTML file plus a "Template instructions.txt". `emailoctopus-templates-master.zip` is a whole template pack with its own LICENSE and README.
- **Browser "Save page" output**, such as `01 Food & Recipes/nmgt/`, whose HTML sits next to a `_files` folder of images.

Sizes vary a lot. The smallest cataloged HTML file is `responsive-email-master/simple.html` at 2,679 bytes. The largest is the nmgt food newsletter at 206,193 bytes. Five cataloged HTML templates are over 102 KB: `lavva-recipes`, the nmgt newsletter, `canva`, and both copies of the Uber template. Gmail clips messages whose HTML is larger than about 102 KB, which is exactly why issue [#12](https://github.com/LLazyEmail/free-email-templates-to-try/issues/12) asks for a size column.

## Architecture

```mermaid
flowchart LR
  subgraph Repo["Repository on main"]
    T["Template folders and files<br/>numbered categories + root items"]
    S["scripts/build-catalog.mjs"]
    D["docs/intro.md<br/>docusaurus.config.js"]
  end
  T --> S
  S -->|"copy"| ST["static/templates/"]
  S -->|"write one page per category"| DC["docs/catalog/*.md"]
  ST --> B["docusaurus build"]
  DC --> B
  D --> B
  B --> OUT["build/"]
  OUT -->|"push to main"| P["GitHub Pages<br/>llazyemail.github.io/free-email-templates-to-try/"]
  GD["gallery-data branch<br/>(planned, PR #22)"] -.->|"rendered HTML + manifest.json"| B
```

The moving parts on `main` are small:

- `scripts/build-catalog.mjs`: the only custom code, 5,186 bytes.
- `docusaurus.config.js`: site title "Free email templates to try", `baseUrl: '/free-email-templates-to-try/'`, docs served at the site root (`routeBasePath: '/'`), `onBrokenLinks: 'throw'`, English only.
- `sidebars.js`: one autogenerated sidebar from `docs/`.
- `docs/intro.md`: the home page, with the credit note, sources, example screenshots and article links from the README.
- `src/css/custom.css`: the default green palette plus a `.template-shot` rule for the screenshots.
- `package.json`: `catalog`, `start`, `build`, `serve`, `clear`. `prestart` and `prebuild` both run `npm run catalog`. It declares Node `>=20`.
- `.github/workflows/deploy.yml` and `.github/workflows/test-deploy.yml`.

`.gitignore` excludes `docs/catalog/` and `static/templates/` with the comment "Generated by scripts/build-catalog.mjs on every start/build". The catalog is never committed; it is rebuilt from the files every time.

## How it works, step by step

### Step 1: decide what is not a template

The script starts by listing the root and dropping anything in `SKIP_ROOT`: `.git`, `.github`, `.docusaurus`, `node_modules`, `build`, `docs`, `src`, `static`, `scripts`, `package.json`, `package-lock.json`, `docusaurus.config.js`, `sidebars.js`, `.gitignore`, `README.md`, `LICENSE` and `AGENTS.md`. `AGENTS.md` does not exist on `main` yet; it arrives with #19, and the skip list already anticipates it. A second set, `SKIP_ANYWHERE`, drops `__MACOSX` and `.DS_Store` wherever they appear. That matters because `08 Ecommerce/ecommerce-html-template/__MACOSX/` is committed, including a 212-byte `._index.html` that would otherwise look like a template.

Everything left is treated as collection content, including the `images/` folder with the README screenshots. It is copied into `static/templates/images/` even though it holds no templates.

### Step 2: copy the collection into the site

The script deletes `static/templates/` and copies every remaining root entry into it, recursively. This is what makes previews work: a template that loads `images/image-1.png` finds it next to itself under `/free-email-templates-to-try/templates/...`.

### Step 3: find templates

It walks the copied tree and keeps files ending in `.html`, `.htm` or `.zip`. Then it applies one rule: if a path matches `.../src/index.html` and a sibling `.../dist/index.html` exists, the `src/` version is dropped. Five folders have both, so five `src/index.html` files are hidden from the catalog. The result on `main` is the line the script prints:

```text
Catalog: 64 templates in 8 categories -> docs/catalog/
```

### Step 4: group by category

For each file, the first path segment decides the category. If it matches `/^\d+\s/` and is a directory, that folder is the category. Otherwise the file goes to `Miscellaneous`. Categories are sorted numerically, with Miscellaneous always last.

### Step 5: name each template

`templateName` builds a readable name from the path. For category files it drops the category folder. If the file is `index.html`, it uses the folder names above it and skips `dist` and `src`, so `01 Food & Recipes/click-your-treat-and-earn-3x-points/dist/index.html` becomes `click-your-treat-and-earn-3x-points`. Otherwise it joins the folders with the file name minus its extension. Paths are URL-encoded segment by segment, including spaces, `&` and parentheses, so links such as `/templates/01%20Food%20%26%20Recipes/food/index.html` work.

### Step 6: write the pages

The script writes `docs/catalog/_category_.json` (sidebar label "Catalog", position 2) and one Markdown page per category. Each page is a table with four columns: Template, Type, Preview, Source. HTML rows get an **Open** link into `pathname:///templates/...`; zip rows get **Download**. Every row links to the file on GitHub under `blob/main`.

### Step 7: build and publish

`npm run build` runs the catalog first, then `docusaurus build`, which writes `build/`. Locally on `main` this succeeds, and `build/` contains 54 HTML files.

On a push to `main`, `deploy.yml` calls `LLazyEmail/documentation-actions/.github/workflows/reusable-docusaurus-pages-deploy.yml@v1` with Node 24 and publishes `build/` to GitHub Pages. On pull requests, `test-deploy.yml` calls `reusable-docusaurus-test-deploy.yml@v1`. Both caller files carry comments explaining their permissions: the deploy caller needs `contents: write` "until documentation-actions#33", and the test caller grants `pull-requests` and `issues: write` because otherwise "GitHub rejects the run (startup_failure)".

The last deploy of `main` is [run 45907427370](https://github.com/LLazyEmail/free-email-templates-to-try/actions/runs/45907427370), successful, for `9bdcc0b`. On 29 December 2026 the home page, `/catalog/billing`, and template previews such as `/templates/09%20Billing/amazon.html` all returned HTTP 200.

## Conventions and rough edges

A collection assembled by uploading files over two years has quirks. The catalog handles some of them and exposes others:

- **`07 Unfiltered/linkedin.txt`** is an HTML email (it starts with an XHTML doctype) of about 103 KB, but it ends in `.txt`, so the catalog does not list it.
- **`02 Startups/uber/index.html` and `02 Startups/uber/codepen/index.html`** are byte-identical, and both appear as separate rows ("uber" and "uber / codepen").
- **`remarkable.html`** still references `placehold.it` once. #10 fixed the five URLs in the Ecommerce template only.
- **Zip templates cannot be previewed.** They are download-only rows, even though most of them contain a ready `dist/index.html`.
- **Old remote images.** Many templates load images from third-party hosts. Some of those hosts are gone, so a preview can show broken images. That is the template as it is today, not a site bug.
- **Licences.** The repository's `LICENSE` is MIT, while the README says the templates are not ours. Issue [#14](https://github.com/LLazyEmail/free-email-templates-to-try/issues/14) notes that "Licences of the 64 collected templates have not been audited", and #17 lists that as an open owner decision.

None of these break the build. They are the kind of thing a gallery has to decide about as it grows.

## Design decisions and trade-offs

1. **Generate, don't maintain.** Category pages are produced from the file tree, so adding a template is adding a file. The cost is that the folder layout *is* the taxonomy, gaps and duplicates included.
2. **Keep templates where they are.** #11 moved nothing. URLs on GitHub stay stable, and the site is a view over the collection.
3. **Copy, don't link.** Copying whole folders into `static/templates/` keeps relative image paths working. The cost is that every non-skipped root entry is published, so new root files must be added to `SKIP_ROOT`.
4. **Fail on broken links.** `onBrokenLinks: 'throw'` makes a bad internal link fail the build instead of shipping a dead link.
5. **Reuse shared workflows.** Both workflows are short callers of `documentation-actions` reusable workflows, which keeps the YAML small and the behaviour consistent with other LLazyEmail sites.
6. **Static only.** There is no server and no runtime rendering. The site is files, which is also why it can later show generated emails by downloading static HTML.

## How to use it or contribute

```bash
git clone https://github.com/LLazyEmail/free-email-templates-to-try
cd free-email-templates-to-try
npm ci
npm start        # dev server, catalog regenerated first
npm run build    # static site in build/
npm run serve    # preview build/
```

To add a template, put it in the right numbered folder, or at the root if it belongs in Miscellaneous, and run `npm run catalog` to see it listed. Do not commit `docs/catalog/` or `static/templates/`. If you add a new root-level tooling file, add it to `SKIP_ROOT`. Open pull requests as drafts; `test-deploy.yml` builds the site on every PR.

## The open work

Seven draft pull requests are open, all with a green **Test build**:

| PR | What it adds | Merge order |
| --- | --- | --- |
| [#18](https://github.com/LLazyEmail/free-email-templates-to-try/pull/18) | Size column and Gmail 102 KB clip flag; reports 5 templates over 102 KB | first |
| [#19](https://github.com/LLazyEmail/free-email-templates-to-try/pull/19) | Repository overview in the README and a new `AGENTS.md` | after #18 |
| [#20](https://github.com/LLazyEmail/free-email-templates-to-try/pull/20) | Credit column, `scripts/sources.json`, `ATTRIBUTION.md` (29 stated, 2 unconfirmed hints, 24 unknown) | after #18 |
| [#21](https://github.com/LLazyEmail/free-email-templates-to-try/pull/21) | Playwright thumbnails for the 39 HTML templates | after #18 and #20 |
| [#22](https://github.com/LLazyEmail/free-email-templates-to-try/pull/22) | "Built with our generator" page from the `gallery-data` branch | after #18, #20, #21 and `_playing_with_lit`#220 |
| [#23](https://github.com/LLazyEmail/free-email-templates-to-try/pull/23) | `docs/plans/next-cycle-execution-plan.md` | independent |
| [#24](https://github.com/LLazyEmail/free-email-templates-to-try/pull/24) | Auto-rebase caller pinned to `pr-rebase` `d21107a` (v1.0.0) | independent |

#18–#22 are stacked: each later branch contains the earlier commits because they all edit `scripts/build-catalog.mjs` or `package.json`. #20 is careful about credits: it only uses evidence inside the repository, such as CodePen readmes and licence files, and marks unknown origins as `unknown` "instead of guessing".

## Lessons learned

1. **A view can upgrade a folder.** One script and a static site turned a file dump into a browsable gallery without touching a single template.
2. **Generated output should be git-ignored.** Rebuilding the catalog on every start means it can never drift from the files.
3. **Skip lists are part of the design.** `SKIP_ROOT` and `SKIP_ANYWHERE` decide what gets published. Every new root file is a decision about that list.
4. **Extensions are a weak signal.** `linkedin.txt` is HTML and is invisible to the catalog.
5. **Say what you don't own.** The credit note in the README and on the home page is the right default for a collection of other people's work, and per-template credits are the next step.

## What's next

- **Land the stack.** #18 → #19 and #20 → #21 → #22, with #24 keeping them rebased. #23 proposes exactly this order and lists five yes/no decisions for me, including whether to merge the stack with merge commits and whether to keep all 64 templates online while the licence audit waits.
- **Connect the pipeline.** [generate-template](./generate-template.md) finds a template by name, resolves its data, renders it and writes the file. Rendering itself goes through [render-template](./render-template.md), which renders named parts and traces each one, and [template-runtime-display](./template-runtime-display.md), which wraps parts in an email shell and can inspect the result. The gallery does not run any of them. Instead, the plan is that source repositories render emails and publish static HTML plus a manifest to a `gallery-data` branch, and #22 reads that branch at build time without any package token. That branch does not exist yet, because [`_playing_with_lit`#220](https://github.com/LLazyEmail/_playing_with_lit/pull/220) is still an open draft, so #22 shows a "not published yet" note until it lands.
- **Show real templates from the pipeline.** #23's second milestone adds Hacker Noon and No More To-Go emails and one sample produced end to end by the three core packages.
- **Keep it fresh and checked.** Later steps add a daily rebuild so new generated emails appear without a commit here, and a validator that fails CI on broken internal preview links.
- **Small cleanups.** List `linkedin.txt`, decide about the duplicate Uber file, and replace the leftover `placehold.it` reference in `remarkable.html`.

The gallery started as a folder where emails were saved. It is now a site where they can be opened, and the next step is to put our own generated emails on the same shelves.
