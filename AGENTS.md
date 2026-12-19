# AGENTS.md — guide for AI agents

`LLazyEmail/content-marketing` is a Markdown content repository: planning notes,
article drafts, newsletters, debate notes, a per-repository article series, and
a LinkedIn post pipeline under `LI/`. There is **no `package.json`, no build and
no test suite** — nothing to install.

**Start here.** Ground truth is `README.md` (overview and the preservation
rule), `CONTRIBUTING.md` (article workflow and naming), and `LI/README.md` plus
`LI/guides/` (LinkedIn pipeline).

## Goals

1. Never delete existing content, files or links. Move material to `archive/`
   (or `LI/archive/<Month>/` for LinkedIn posts), reorganize it, or add indexes
   instead. Remove something only when there is a clear, agreed decision to do
   so (README, "Important rule").
2. When reorganizing, update the trackers and indexes that point at the moved
   material.
3. Keep changes small and single-purpose; open pull requests as drafts unless
   told otherwise.

## Map

- `README.md` — Overview, quick navigation, proposed folder structure, CI notes,
  preservation rule
- `CONTRIBUTING.md` — Idea → draft → ready → submitted → published workflow,
  naming conventions
- `planning/` — `content-calendar.md`, `submissions.md`, `schedule.json`, status
  legend, frontmatter guide, templates, folder index
- `drafts/`, `published/index.md`, `unprocessed-content/`, `archive/` — Article
  drafts, published list, raw inbox, superseded material
  (`archive/guidelines.md`)
- `articles/repo-series/` — "How it works" article per repository (`<repo>.md` +
  `<repo>-sources.md`) and an index `README.md` with PR and status
- `series/`, `CLI-tool-four-articles/`, `Files for articles/`, `newsletters/`,
  `nmtg/`, `MTE/`, `hn/`, `js/`, `business-cases/` — Older article, series and
  newsletter material
- `debates/donbas-pro-russian-myth/` — Debate notes (PDF/DOCX), `sources.md`,
  `README.md`
- `assets/` — `images/` and `pdfs/` folders (each with a README)
- `LI/` — LinkedIn content machine (see below)
- `.github/workflows/auto-rebase-prs.yml` — The only workflow (see CI)
- `.gitignore` — Keeps new `*.mp4` / `*.mov` videos out of git; inventory and
  Dropbox links in `LI/images/VIDEOS.md`
- Root `*.pdf`, `*.png`, `*.csv`, `*.md` — Research reports and loose drafts;
  keep them (see `planning/root-files-notes.md`)

## LinkedIn pipeline (`LI/`)

The folder a post lives in tells you its stage:

```text
LI/images/         photo dump
LI/posts/          active work (draft / idea / ready)
LI/<Month>/        scheduled (e.g. LI/December/)
LI/archive/<Month>/ published (e.g. LI/archive/November/)
```

- One post = one folder `<NN-short-name>/` containing `post.md` (text +
  frontmatter), `images/` (with `.gitkeep` when empty) and an optional
  `README.md` preview with 300px images. See
  `LI/guides/single-post-organization.md`.
- `post.md` frontmatter: `title`, `status` (`draft` / `scheduled` /
  `published`), `live_url` (empty until published), `tags`.
- Scheduled posts get a row in `LI/scheduled.md`; published posts get a row and
  live link in `LI/published.md`. Month folders have their own `README.md`
  tables (e.g. `LI/December/README.md`), and `LI/posts/README.md` lists active
  posts and stubs.
- Step-by-step procedures live in `LI/guides/`: `skill-mark-published.md`,
  `skill-move-processed-posts.md`, `skill-rewrite-first-person.md`,
  `skill-list-needs-text.md`. Follow them exactly when a task matches.
- Known leftovers: some scheduled posts still have image-only folders in
  `LI/posts/`, and several `LI/December/` folders have no `images/` directory.
  Don't "fix" these unless asked.
- Planning: `LI/planning/next.md`, `LI/planning/queue.md`, `LI/attack-plan.md`,
  `LI/needs-text.md`.

## Conventions

- Article files: `kebab-case-title.md`; series: `series/name/01-title.md`;
  assets: descriptive names, no spaces (`CONTRIBUTING.md`). Some older folders
  and files have spaces in their names — leave them as they are.
- Draft frontmatter: `title`, `status`, `platform`, `target_date`, `tags`,
  `author` (`planning/frontmatter-guide.md`).
- Statuses: `idea`, `draft`, `ready`, `submitted`, `published`, `scheduled`,
  `on-hold`, `rejected` (`planning/status-legend.md`).
- LinkedIn images: resize to max 1200px on the long side, JPEG quality ~80
  before committing (`LI/guides/single-post-organization.md`).
- Do not add new large videos; they belong in Dropbox (`LI/images/VIDEOS.md`).
- Recent LinkedIn branches use the `featured/<short-name>` prefix (e.g.
  `featured/schedule-63-e8-66-f1-70-f5-71-f6`); repo-series articles use
  `articles/repo-series-<repo>`.

## Verify

There are no configured lint, test or build scripts. Before opening a PR:

```bash
# only the intended files changed; nothing deleted unintentionally
git status --short
git diff --stat main...HEAD
# optional; the repo has no markdownlint config or CI job for it
npx markdownlint-cli2 AGENTS.md README.md
# optional; checks relative links and anchors offline
lychee --offline AGENTS.md README.md
```

For LinkedIn changes, also confirm each moved post folder still has its
`post.md`, its frontmatter `status` matches its folder, and the matching tracker
(`LI/scheduled.md`, `LI/published.md`, month or posts `README.md`) is updated.

## CI

`.github/workflows/auto-rebase-prs.yml` runs every 6 hours and on manual
dispatch. It keeps open PR branches current with `main`, labels conflicting PRs
`has-conflicts`, and labels PRs with failing checks `checks-failing`. It is
**not** triggered by pull requests, so a PR may show no checks; that is
expected.

## Commits and pull requests

- Work on a branch from `main`; open the PR as a draft.
- Add this trailer to commits:

```text
Co-authored-by: petroved <arthur.tkachenko.netweight@gmail.com>
```
