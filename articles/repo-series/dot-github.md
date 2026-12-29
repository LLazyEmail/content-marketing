---
title: "The Front Door: Mapping LLazyEmail's Public Repositories in One GitHub Org README"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [github, documentation, open-source, architecture, developer-experience]
series: repo-series
repo: https://github.com/LLazyEmail/.github
---

# The Front Door: Mapping LLazyEmail's Public Repositories in One GitHub Org README

*Part of a series on the repositories behind LLazyEmail. This one is about one of the smallest repositories we own and the first one most visitors see: the organization profile.*

This article reflects [`LLazyEmail/.github` at `352ebb9`](https://github.com/LLazyEmail/.github/tree/352ebb93da9bf40af2747d0372b3d96d3d264959), checked on 29 December 2026. The verification details are in the [sources file](./dot-github-sources.md).

---

## The problem: 72 public repositories and no map

Open [github.com/LLazyEmail](https://github.com/LLazyEmail) and you see the organization's repositories. On 29 December 2026 there are 72 public ones: 69 are not archived and 3 are archived. Four of the 72 are forks. The names give you some hints (`markdown-to-email`, `render-template`, `react-email-table`), but they do not tell you:

- which repositories you need to generate an email today
- which packages are on npmjs and which are on GitHub Packages
- which repository owns file writes, and which one must not do file I/O
- where the shared CI and pull request automation live
- which of the starters and experiments are worth opening at all

For most of the organization's life, those answers lived in the maintainer's head and in a profile README that was changed directly a couple of dozen times between 2022 and 2026. In November 2026 that README was rewritten into a front door. This article explains how that front door works, what it leaves to other repositories, and where it has drifted since.

## How the `.github` repository works

GitHub gives every organization a special repository named `.github`. Two of its features matter here:

1. **The profile README.** If the repository is public and contains `profile/README.md`, GitHub renders that file on the organization's overview page. It is ordinary GitHub-flavored Markdown, with tables, Mermaid diagrams, badges and links.
2. **Default community health files.** Supported files such as `CONTRIBUTING.md`, `SECURITY.md`, issue and pull request templates, and `FUNDING.yml` in a public `.github` repository act as defaults for repositories in the organization that do not define their own.

[LLazyEmail/.github](https://github.com/LLazyEmail/.github) is public and uses `main` as its default branch. It uses the first feature heavily. The second is mostly unused, which a later section covers.

The whole repository is five Markdown files: 922 lines in total. There is no build, no package manifest and no generated output. A merge to `main` is the publishing step.

```text
profile/README.md     535 lines   the organization profile
docs/repositories.md  147 lines   the full categorized repository catalog
docs/architecture.md  128 lines   how the core repositories relate
docs/contributing.md  104 lines   contribution, AI agent, CI and release conventions
README.md               8 lines   a pointer for people who open the repo itself
```

```mermaid
flowchart LR
  V["Visitor at github.com/LLazyEmail"] --> P["profile/README.md"]
  G["Visitor at LLazyEmail/.github"] --> R["README.md"]
  R --> P
  R --> A["docs/architecture.md"]
  R --> C["docs/repositories.md"]
  R --> D["docs/contributing.md"]
  P --> A
  P --> C
  P --> D
  A --> S["Individual repositories, their READMEs and AGENTS.md"]
  C --> S
  D --> S
```

The profile links to those pages with full GitHub URLs on `main`, so the links still work when GitHub displays the profile on the organization page. The three pages in `docs/` link to each other with relative paths. The closing section of the profile, "About this profile repository", repeats the whole five-file map for anyone who read to the end.

The root `README.md` is four bullet points under a one-line description, pointing visitors who open the repository directly to the other files.

## A short history: 33 commits

The repository started on 28 April 2022 with `278aa1f`, which contained only a root README. The profile was created the same day. [PR #1](https://github.com/LLazyEmail/.github/pull/1), from Svitlana007, was merged on 22 July 2022 and changed `profile/README.md`. For the next four years, the repository stayed at two files, mostly maintained through commits simply titled "Update README.md".

Two pull requests in November 2026 created the current structure:

| Pull request | Merged on | Merge commit | Change |
| --- | --- | --- | --- |
| [#3](https://github.com/LLazyEmail/.github/pull/3) | 3 November 2026 | `369ce92` | Expanded the profile from 171 to 534 lines and added the three `docs/` pages |
| [#4](https://github.com/LLazyEmail/.github/pull/4) | 16 November 2026 | `352ebb9` | Updated the shared Action pins, added `generate-template-server`, and fixed the catalog tables |

Nothing has been merged since 16 November 2026. The current main branch has 33 commits in total, or 30 if you follow only first parents. There are no tags and no releases.

## Designing for the first sixty seconds

The profile opens with five badges: two for the documentation site (GitHub Pages and `docs.llazyemail.com`), one for the star count of `awesome-email-marketing`, one for LinkedIn and one for the license overview ("MIT (most repos)"). Then comes one sentence:

> **Tools, templates, React components, reusable GitHub Actions, and curated lists for building emails** — write in Markdown or composable functions, get responsive HTML (or React email trees) out, and ship them through shared CI.

Below that is a **"Quick navigation" table** keyed by intent rather than by repository. It has 13 rows; here is an excerpt, taken from the live profile and reduced to link labels:

| I want to... | Go to |
| :--- | :--- |
| Start generating HTML today | Getting started |
| See how core repos connect | Architecture |
| Convert Markdown to email | Main project (markdown-to-email) |
| Install npm / GitHub Packages | npm packages |
| Adopt shared CI | CI & workflow conventions |
| Contribute or run an AI agent | Contributing · AGENTS.md |

Organizing by intent is the key move. A visitor rarely arrives wanting "the repository called `template-runtime-display`". They arrive wanting to render an email, find a React table component, or fix CI.

After the navigation, "What is LLazyEmail?" states the mission in one line and gives a six-row overview of the ecosystem: generation, part rendering, the Markdown path, templates, CI and knowledge. It also carries a rule for the rest of the page:

> We do **not** invent marketing stats here. Star counts and package versions below are taken from GitHub / npm at documentation time and will drift.

## A rendering gotcha: emoji headings and anchors

Many of the profile's section headings start with an emoji (`## 🎯 What is LLazyEmail?`, `## 🏗 Architecture`), which makes the long page easier to scan. GitHub strips most emoji when it builds the heading anchor but keeps the space after it, which becomes a leading hyphen. The quick-navigation links therefore point at `#-what-is-llazyemail` and `#-architecture`, not `#what-is-llazyemail`.

The live organization page shows that the rule is not quite universal. Of the 14 fragment links in the profile, 13 match a rendered heading. The one that does not is line 25, the link to the React design system:

```markdown
| Use React email components | [React design system](#-react-design-system) |
```

Its target heading is `### ⚛️ React design system`. The atom emoji consists of two characters: U+269B ATOM SYMBOL followed by U+FE0F, a variation selector. GitHub removes the first character but keeps the invisible variation selector in the anchor. The link and the heading therefore differ by a character that a reader cannot see. Copying the anchor from the rendered page, or removing the emoji variation selector from the heading, avoids this.

## Getting started: five paths, real commands

The "Getting started" section offers five lettered paths instead of one tutorial, because the ecosystem has two generations of tooling and both are in use. It starts by noting that Node requirements differ: many packages want Node 20 or later, and some CLIs want 22 or 24, so the reader should check each package's `engines`.

**A. New catalog-based generator** is the recommended path for new templates. The profile installs `markup-generator` from public npm and the scoped packages from GitHub Packages, then shows a minimal generator:

```ts
import { createGenerator } from '@llazyemail/generate-template';

const generate = createGenerator({
  catalog: [{ ids: ['welcome'], render: (p) => `<p>Hello ${(p as { name: string }).name}</p>` }],
  samplePayloads: { welcome: { name: 'Alex' } },
  outDir: 'generated',
});

await generate.run({ templateId: 'welcome', payload: { name: 'Alex' }, write: { out: 'generated/welcome.html' } });
```

The example shows a named catalog entry, a function returning a string, and a separate write step. For the command line, it assumes a project `generate-template.config.*` that exports `createProjectGenerator`, after which `npx generate-template --list` and `npx generate-template --all --out=generated` work.

**B. Markdown → email** clones the original [markdown-to-email](https://github.com/LLazyEmail/markdown-to-email) engine, which reads `./source/source.md`. `npm run dev:parseFull` produces HTML and `npm run dev:parseReactFull` produces a React tree.

**C. Inspect a broken part** uses the runtime's inspector:

```bash
npx template-runtime-display inspect ./letter.mjs --out report.html
# or live:
npx template-runtime-display dev ./letter.mjs
```

**D. Render in CI on every PR** is a partial workflow that checks out the code and runs the shared [email-template-workflows](https://github.com/LLazyEmail/email-template-workflows) action at `@v3`, writing to `generated` and uploading that directory.

**E. Read the docs and lists** points to the product documentation and the two curated lists.

Most paths end in a command you can paste. A profile that only describes things is a brochure; one with runnable commands is documentation.

## Two diagrams for the core

The profile and `docs/architecture.md` each contain a Mermaid flowchart. The profile diagram groups the core repositories into five boxes: template consumers, generation, rendering, the Markdown path and shared Actions. The architecture page expands this to six groups by separating documentation CI.

The following diagram combines the main rendering path from both files:

```mermaid
flowchart TB
  Consumers["hn_email_template · postmark-transactional-template-simple · _playing_with_lit"]
  Gen["@llazyemail/generate-template<br/>createGenerator · run / writeAll · CLI"]
  TRD["@llazyemail/template-runtime-display<br/>email shell · inspect · dev"]
  RT["@llazyemail/render-template<br/>ordered parts · compose · traces"]
  Markup["markup-generator<br/>disk writes · filenames"]
  MTE["markdown-to-email<br/>Markdown → HTML / React"]
  CI["email-template-workflows@v3"]
  HTML["generated/*.html"]

  Consumers --> Gen
  Consumers --> TRD
  TRD --> RT
  Gen -.->|"consumer injects render()"| TRD
  Gen --> Markup
  MTE --> Markup
  Markup --> HTML
  CI -->|"render → artifact"| HTML
```

`docs/architecture.md` turns this into a five-step consumer path: define a catalog of `{ ids, render }`, call `createGenerator`, build HTML as strings inside each `render`, persist through `run({ write })` or `writeAll`, and optionally add CI rendering. It also lists three CLI calls:

```bash
npx generate-template --list
npx generate-template --all --out=generated
npx generate-template --template=welcome --data=./payload.json
```

The diagram alone is not enough. Under the profile diagram sits the most useful table on the page, the **ownership rules**:

| Package | Owns | Does not own |
| --- | --- | --- |
| `markup-generator` | Disk writes, filenames, read helpers | Template content |
| `@llazyemail/generate-template` | Catalog, payloads, `run` / `writeAll`, CLI | Part compose / email chrome |
| `@llazyemail/render-template` | Ordered parts + compose + traces | Catalog / file I/O |
| `@llazyemail/template-runtime-display` | Email shell, inspector, quality helpers | Generation catalog |
| `generate-template-server` | HTTP surface over `run()`: `/render`, `/render-preview`, `/render-many` (zip), auth, metrics | Generation logic |
| `email-template-workflows` | CI install → render → artifact → comment | Your template source |
| `markdown-to-email` | Markdown syntax → HTML / React layouts | Modern catalog CLI |

The "does not own" column is what makes it work. In a multi-repository ecosystem the most common architectural mistake is quiet duplication: a template repository that grows its own little build pipeline because nobody told it one already exists. The profile says it explicitly: consumers **inject** `render` functions into `createGenerator` rather than reimplementing validation and write pipelines. The architecture page adds an eighth ownership layer for `validator`, the small TypeScript validation helpers.

The two diagrams are maintained separately, and they are not identical. The deeper one adds edges from `hn_email_template` and `_playing_with_lit` to the generator or runtime, and from Postmark to `render-template`. Neither diagram includes `generate-template-server`, even though PR #4 added that server to the profile's ownership table and to the catalog.

The Markdown engine still has its own "Main project" section on the profile. It links to the content source, the HTML and React replacement modules, and the write module, and it keeps a collapsed list of older npm dependencies. A note at the end says that new template repositories prefer the catalog-based generator, while both paths remain first-class.

## The catalog: the public repositories, categorized

The profile's "Repository index" is a set of highlights. It has six subsections with 48 rows, plus three archived repositories inside a collapsed `<details>` block. The "Documentation side" section is a separate table for the product docs, `documentation-actions`, the curated lists and other documentation sites.

The complete list is meant to live in `docs/repositories.md`, which has eleven repository categories and a final notes section. Counting the rows on 29 December 2026 gives 75 unique entries:

| Category | Rows |
| --- | ---: |
| Core pipeline | 7 |
| Markdown tooling | 4 |
| Production templates | 4 |
| Documentation & curated lists | 7 |
| React design system | 9 |
| Remix / brand starters | 10 |
| Starters, editors & utilities | 15 |
| Experiments & sandboxes | 13 |
| Forks | 2 |
| Other active repositories | 1 |
| Archived / legacy | 3 |
| **Total** | **75** |

Each row has five columns: the repository link, its description, primary language, star count and notes. The notes column records forks and archived repositories.

Categorizing this many repositories forces useful decisions. "Experiments & sandboxes" is an honest label that tells visitors not to build on something. "Archived / legacy" keeps old work discoverable without implying it is maintained. The `content-marketing` repository that holds this article is itself listed under experiments.

The page header states the sourcing rule: the inventory is generated from `gh repo list` metadata and each repository's README, and star counts and archive flags come from the GitHub API. The header still says "Public repos listed: **74**", although adding `generate-template-server` brought the actual number of rows to 75. The archived count (3) and fork count (4) in the header match the current public repositories. Only two forks are in the separate "Forks" category; the other two, `assemblya` and `fuck-ecoflow`, sit with the documentation sites and are marked `· fork`.

## Packages: two registries, one table each

LLazyEmail publishes to two registries, and confusing them leads to failed installs. The profile has a dedicated section with two tables listing nine packages in total.

- **npmjs.com (public):** `markup-generator`, `markdown-regex`, `@lazyemail/markdown-to-email`, `email-template-object`.
- **GitHub Packages (`@llazyemail` scope):** `generate-template`, `template-runtime-display`, `render-template`, `validator`, and `simple-tags`. These are documented as needing a token with `read:packages` and an `.npmrc` scope mapping, copied from each repository's `.npmrc.example`.

Notice the near-collision: `@lazyemail` (one "l", on npmjs) versus `@llazyemail` (two, on GitHub Packages). Putting the two registry tables next to each other helps prevent "package not found" issues.

Every version in those tables is labelled "Approx. version", with a note to confirm before pinning. That warning is justified now. On the public npm registry, `markup-generator` is at 4.3.1 and `markdown-regex` at 2.2.14, while the profile lists 4.1.0 and 2.1.1. The other two public npm packages still match the profile (`@lazyemail/markdown-to-email` 3.0.2 and `email-template-object` 0.2.0). In the GitHub Packages group, `generate-template` lists 1.9.0 and its repository is now at 1.9.2; `template-runtime-display` lists 1.2.1 and is now at 1.3.0; `simple-tags` lists 5.0.0, while the `package.json` in `_trying_simple_tags` says 6.1.0.

The simple-tags naming is also slightly inconsistent within the documentation. The profile calls it `simple-tags` "(org package)", while `docs/contributing.md` lists `@llazyemail/simple-tags` and adds that the package name is `simple-tags`. The current package manifest uses `@llazyemail/simple-tags`.

## Conventions for humans and AI agents

The later part of the profile covers conventions, which `docs/contributing.md` expands into more detail.

**Contributing.** Open small, single-purpose draft PRs; extend, annotate or archive curated content rather than deleting it; follow the target repository's own guides; never commit secrets. Commits made for the maintainer include a `Co-authored-by: petroved <…>` trailer. Contributors request review when CI is green, but merging and closing require the human owner.

**Shared CI.** The profile recommends thin callers rather than copied job YAML:

- `LLazyEmail/email-template-workflows@v3` handles rendering, artifacts, job summaries and pull request comments. It has command, script and build-command modes. The older `@v2` keeps email-specific defaults such as a 102 KB size limit.
- `LLazyEmail/documentation-actions@v2` handles Docusaurus sites and awesome lists. Version 2 prefers short workflow names such as `reusable-test-deploy`, `reusable-pages-deploy`, `reusable-readme-sync`, `reusable-image-check` and `reusable-pr-report`. Long names still work during v2 and are scheduled for removal in v3.

Both recommended major versions are still current: documentation-actions has reached v2.21.1 and email-template-workflows v3.1.1.

**Releases.** Three patterns are documented: `.changelog/` fragments followed by a release PR for the Actions repositories, Changesets for `generate-template` and similar libraries, and a GitHub Release plus a publishing workflow for packages such as `markup-generator`. The rule across all of them is not to hand-edit a compiled changelog when a fragment or Changesets system exists.

**AI agents.** This repository has no `AGENTS.md` of its own. Instead, the profile and `docs/contributing.md` tell agents to read the target repository's root `AGENTS.md` first. The contribution guide links to seven such guides: `generate-template`, `markup-generator`, `template-runtime-display`, `email-template-workflows`, `documentation-actions`, `hn_email_template` and `documentation`. All seven were present when checked. The shared expectations include:

- Treat `src/` and tests as ground truth; keep docs in sync without deleting historical guidance.
- Prefer `createGenerator` and injected `render` functions over duplicating a local build pipeline.
- Prefer thin callers of the shared CI repositories.
- Return strings from parts passed to `render-template`; stringify Lit or React output first.
- Open draft PRs; never merge or close unless the human owner asks.



## What GitHub does not provide by default here

The repository does not act as a full organization-wide defaults repository. There is no `SECURITY.md`, `CODE_OF_CONDUCT.md`, `SUPPORT.md`, funding configuration, issue template or pull request template on `main`. Individual repositories are expected to carry their own.

The existing contribution page is named `docs/contributing.md`, in lowercase. GitHub's community profile API recognizes that file as the contributing guide for this repository itself and reports a community health score of 25. GitHub's documentation names the default file `CONTRIBUTING.md`. If the goal is to offer this guide as an organization default, adding a conventional `CONTRIBUTING.md` that points to the existing page would make that intent explicit without losing the current content.

There are also no workflows on `main`. The GitHub Actions API reports zero workflows and zero runs. The homepage therefore has no automated check for links, anchors, table columns or catalog freshness.

Dependency automation is absent as well. No Renovate or Dependabot configuration exists on `main`. The branch `renovate/configure` still exists at `0c36097`, from December 2023, and contains a six-line `renovate.json`:

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": [
    "config:recommended"
  ]
}
```

That change was [PR #2](https://github.com/LLazyEmail/.github/pull/2), closed without merging on 27 January 2026. The profile's common rules still say that Renovate updates pinned third-party Actions; this repository itself has no such Actions to update.

The profile's license badge describes most repositories in the organization. GitHub reports no license for `LLazyEmail/.github` itself, which matches the file list.

## Keeping the front door accurate

A profile like this is only valuable while it is true, and it starts going stale the day it merges. The previous version of this article described a November 2026 audit. [PR #4](https://github.com/LLazyEmail/.github/pull/4) fixed three of the problems found then:

1. **Old Action pins.** The profile now names `documentation-actions@v2` and `email-template-workflows@v3`.
2. **A missing repository.** `generate-template-server` now appears in the catalog and in the ownership table.
3. **Silently broken Markdown.** Catalog tables previously had five cells per row under four-column headers, so GitHub dropped the note that marked forks. Every catalog table now has a "Notes" column. All 31 Markdown tables across the five files have consistent column counts today.

A new comparison on 29 December 2026 found further drift.

### A new shared CI repository is missing

[LLazyEmail/pr-rebase](https://github.com/LLazyEmail/pr-rebase) was created on 27 December 2026 and released v1.0.0 the same day. It was extracted from `documentation-actions` and provides automated pull request rebasing, conflict reporting, failing-check reporting and handling of superseded fork PRs. None of the five files in `.github` mentions `pr-rebase`. Both the profile and `docs/contributing.md` still list auto-rebase among the features described for `documentation-actions`.

The older repository still contains its auto-rebase workflows, so those descriptions are not entirely obsolete, but a newcomer following the profile would not discover the separate project. For example, `content-marketing` now calls the new repository in `.github/workflows/auto-rebase-prs.yml`:

```yaml
        uses: LLazyEmail/pr-rebase/actions/auto-rebase@v1
```

### The catalog and the public inventory differ

Seventy-one of the 75 catalog rows match a currently public repository. The one current public repository absent from the catalog is `pr-rebase`. The other four catalog rows do not correspond to repositories in the current public inventory. Since the catalog presents itself as an inventory of public repositories, its next refresh should reconcile those rows against the unauthenticated public list.

The stored metadata has also aged. Four catalog rows that match public repositories have different star counts from today: `awesome-email-marketing` shows 78 against 125, `awesome-newsletters` 4 against 6, and two others differ by one. Three rows show a different primary language. The archive and fork markers for the 71 matching rows are still correct.

### Historical links now have known destinations

The profile keeps `generator-module` and `_trying-lit` as historical links and says they are not in the current public inventory. The catalog notes say they may have been renamed or removed. GitHub now redirects `generator-module` to `markup-generator` and `_trying-lit` to `hn_email_template`. The profile already points readers from `_trying-lit` toward `_playing_with_lit`, which is a different suggestion from where the old URL actually redirects.

### Smaller inconsistencies between copied sections

- The release tables in both the profile and `docs/contributing.md` describe moving floating major tags as `v1`, while the CI sections recommend `@v2` and `@v3`.
- The CI example in path D uses `actions/checkout@v7`, while the common rules ask for third-party Actions to be pinned to a full commit SHA with a version comment.
- The profile calls Markdown the "classic pipeline" and also gives `markdown-to-email` a "Main project" section, while `docs/architecture.md` calls it the "legacy engine". The terminology is understandable in context, but a single term would make the relationship clearer.

### Practices that would keep it current

- **Generate what you can.** A small script can compare the public repository list with `docs/repositories.md` and report missing repositories, stale entries and changed archive flags.
- **Link instead of copying.** Where the profile mentions a workflow name or a config value, linking to the source file lets a reader verify it in one click.
- **Add a lightweight check.** A workflow that checks table widths and fragment links would have caught both the earlier catalog problem and the current navigation anchor.
- **Prefer small refresh PRs.** A profile refresh that touches one concern keeps the review quick, as PR #4 showed.
- **Extend, do not rewrite.** The profile ends by asking contributors to send a draft PR that extends sections rather than deleting them. Older sections such as "Learning resources" preserve context. That section links to 27 articles and tools, including thirteen HackerNoon articles by Arthur Tkachenko grouped into three collapsed lists.

## Open work in the repository

On 29 December 2026 the repository has no open pull requests. Of its four pull requests overall, three were merged and one, the Renovate setup, was closed.

Two issues are open, both created on 16 November 2026. They track pull request maintenance across the organization: one lists stale pull requests, and the other is a merge queue for the maintainer. Neither is a change request for the profile itself.

Besides `main`, three remote branches remain: the two branches from merged PRs #3 and #4, and the unmerged `renovate/configure` branch.

## What the profile does not do

It is worth listing the non-goals, because they kept the profile focused:

- It does not duplicate each repository's README. It links to it.
- It does not try to be the product documentation. That lives at [docs.llazyemail.com](https://docs.llazyemail.com), built from the separate documentation repository.
- It is not intended to describe internal operations or list non-public repositories.
- It does not hide experiments. It labels them.
- It does not enforce the conventions it describes. Enforcement happens in the workflows and tests of the individual repositories.

## Design decisions, summarized

| Decision | Why | Trade-off |
| --- | --- | --- |
| Front profile + deep `docs/` pages | One entry page, room for detail | Several places to keep in sync |
| Quick navigation by intent | Visitors come with jobs, not repo names | Needs updating when jobs change |
| Lettered getting-started paths | Two tool generations in active use | Slightly longer section |
| Mermaid diagrams + ownership table | Shows edges *and* boundaries | Diagrams are hand-maintained and differ |
| Two registry tables | Prevents `@lazyemail` / `@llazyemail` confusion | Versions go stale; labelled approximate |
| Conventions on the org page | One place for cross-repo rules | Must match each repo's `AGENTS.md` |
| Facts from metadata; source repo wins | Clear rule when they disagree | Requires periodic refresh |
| Markdown only, no workflows | Nothing to install or build | Drift is found only by manual review |

## Lessons learned

1. **Organize the front page by intent.** "I want to…" beats an alphabetical list of repositories.
2. **Write down what each repository does not own.** Boundaries prevent duplication better than diagrams do.
3. **Put runnable commands on the front page.** A visitor should be able to try something quickly.
4. **Copy-paste examples rot fastest.** Version pins and package tables need the most frequent checks.
5. **Validate your tables and anchors.** GitHub will not tell you that it dropped a table cell or that an anchor leads nowhere.
6. **Diff the catalog against the API.** Missing and renamed repositories are a query away.
7. **Say how fresh a number is.** "Approx. version, confirm with `npm view`" is honest and cheap.
8. **Treat AI agents as readers.** Cross-repository rules belong somewhere every agent will look, and the organization profile is that place.

## See it

The profile is live at [github.com/LLazyEmail](https://github.com/LLazyEmail), and its source is [LLazyEmail/.github](https://github.com/LLazyEmail/.github). Its closing paragraph gives the maintenance rule that matters most: if something drifts, prefer the source repository. If your organization has more than a handful of repositories, write the quick-navigation table first, then the ownership table. Everything else is detail.
