---
title: "One Repo to Run Them All: How documentation-actions Keeps a Fleet of Docs Sites Green"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [github-actions, docusaurus, ci-cd, devops, open-source]
series: repo-series
repo: https://github.com/LLazyEmail/documentation-actions
---

# One Repo to Run Them All: How documentation-actions Keeps a Fleet of Docs Sites Green

*Part of a series on the repositories behind LLazyEmail. This one is about the plumbing: one repository of GitHub Actions that runs CI for every documentation site we maintain.*

---

## The problem: twelve copies of the same YAML

By autumn 2026 we had a handful of documentation websites, all built with [Docusaurus](https://docusaurus.io/):

- [awesome-email-marketing](https://github.com/LLazyEmail/awesome-email-marketing): an awesome list with a Docusaurus site in `website/`
- [awesome-newsletters](https://github.com/LLazyEmail/awesome-newsletters): the same pattern for newsletters
- [assemblya](https://github.com/atherdon/assemblya): a docs site at the repo root, in English and Ukrainian
- [fuck-ecoflow](https://github.com/atherdon/fuck-ecoflow): a docs site with Git LFS media
- plus newer ones such as [free-email-templates-to-try](https://github.com/LLazyEmail/free-email-templates-to-try) and the org-level `documentation` site

Every one of them needed the same chores. Build the site on each pull request. Deploy to GitHub Pages on `main`. Lint the Markdown. Check links. Regenerate a changelog after each merge. Keep open PRs up to date with `main`. Ask first-time contributors to star the repository.

Each repo started with its own copy of these workflows. Then the copies drifted. When the auto-rebase logic got a bug fix in one repo, the other repos kept the bug. When a third-party action needed pinning to a commit SHA, someone had to do it five times. On a curated list that gets several outside PRs a day, a broken workflow is more than a red badge. It becomes a queue of contributors waiting on you.

[documentation-actions](https://github.com/LLazyEmail/documentation-actions) (we call it **DA**) is the fix. It started on **29 October 2026** with a Renovate config and a README stub. Two months later, on **29 December 2026**, it has **450 commits, 73 tags (v1.0.0 through v2.21.1, plus the floating `v1` and `v2`), 42 workflow files and 13 composite actions**. The current release is **v2.21.1**, and at least eight public repositories call DA. Since 27 December 2026, the LLazyEmail repositories get their auto-rebase from a separate repository extracted from DA, [pr-rebase](https://github.com/LLazyEmail/pr-rebase). This article covers how it all works, why it's built this way, and what broke along the way.

---

## The architecture in one picture

DA has three layers. [`docs/architecture.md`](https://github.com/LLazyEmail/documentation-actions/blob/main/docs/architecture.md) shows them like this:

```text
Consumer workflow (triggers + permissions)
        ↓ workflow_call
Reusable workflow (.github/workflows/reusable-*.yml)
        ↓ uses (optional)
Composite action (actions/<name>/)
```

### Layer 1: the consumer's thin caller

The consumer repo (we call it a *caller*) keeps the parts that are really about that repo: **when** to run (triggers and path filters), **what it may do** (permissions), and **how it differs** (inputs). Everything else is a single `uses:` line. This is the whole changelog workflow in awesome-email-marketing:

```yaml
name: Update changelog

# Push, not pull_request: a merged fork PR runs pull_request with a
# read-only GITHUB_TOKEN, and github-actions[bot] is then denied on push.
on:
  push:
    branches:
      - main
    paths-ignore:
      - 'CHANGELOG.md'
      - 'website/src/data/changelog.json'
  workflow_dispatch:

permissions:
  contents: write

jobs:
  changelog:
    uses: LLazyEmail/documentation-actions/.github/workflows/reusable-changelog.yml@v2.20.1
    with:
      working-directory: website
      cache-dependency-path: website/package-lock.json
      commit-paths: CHANGELOG.md website/src/data/changelog.json
    secrets: inherit
```

That file has no logic in it. The 73-line shared reusable workflow regenerates the changelog and writes it back through shared retry logic, all maintained in one place. Auto-rebase shows how much a thin caller can hide: DA's implementation is a 201-line reusable workflow, a 179-line composite action, and 947 lines across `rebase.js` and `supersede.js`. When aem moved five PR-hygiene workflows onto DA in [aem#408](https://github.com/LLazyEmail/awesome-email-marketing/pull/408), the diff was **+10 / −69**. The entry-format check alone went from 37 lines to 2.

Today aem's 17 workflow files add up to 452 lines. The biggest is the GitHub Pages deploy at 61 lines, and it's still inline for a reason explained below. Most of its DA callers are 13 to 39 lines.

### Layer 2: reusable workflows

A reusable workflow is a normal workflow file with `on: workflow_call`. It declares typed `inputs` (string, boolean, number), and the caller passes them with `with:`. The caller's `GITHUB_TOKEN` and secrets flow in with `secrets: inherit`.

Reusable workflows are the right tool for **whole jobs**: "build the Docusaurus site", "deploy to Pages", "regenerate the changelog and push it back". DA ships one per chore:

| Category | Reusable workflows |
| --- | --- |
| Docs CI | `reusable-docs-suite` (one call for a new site), `reusable-docs-ci` (umbrella), `reusable-markdownlint`, `reusable-link-check`, `reusable-test-deploy` |
| Deploy | `reusable-pages-deploy` (actions/deploy-pages), plus a peaceiris `gh-pages` example |
| Commit-back | `reusable-changelog`, `reusable-docs-index`, `reusable-catalog-api` |
| PR hygiene | `reusable-auto-rebase`, `reusable-close-superseded`, `reusable-label-conflicts`, `reusable-pr-report`, `reusable-star-request` |
| Content checks | `reusable-readme-sync`, `reusable-sync-feedback`, `reusable-readme-only`, `reusable-thin-content`, `reusable-image-check`, `reusable-entry-format`, `reusable-awesome-checks`, `reusable-npm-check` |

Of the 42 workflow files, 35 are reusable and 7 are DA's own CI and release automation. For a brand-new Docusaurus site, [`reusable-docs-suite`](https://github.com/LLazyEmail/documentation-actions/blob/main/docs/docs-suite.md) (added in v2.3.0) runs the docs CI and can optionally deploy to Pages, check README sync and label conflicts from a single call.

The commit-back workflows can all fire after the same merge. They push through `git-push-retry`: if `main` moved and the push is rejected, the job pulls with `git pull --rebase --autostash origin main` and tries again, up to five attempts by default.

### Layer 3: composite actions

Some logic is needed *inside* other jobs, not as a job of its own. For that, DA ships 13 composite actions under `actions/<name>/`: `auto-rebase`, `close-superseded`, `docs-sync-feedback`, `lychee-link-check`, `docusaurus-build`, `git-push-retry`, `markdownlint`, `star-request`, `thin-content-check` and a few more. A composite action is a list of steps that runs in the caller's job, on the caller's runner.

The rule we settled on is in the skill file: **whole-job reuse is a reusable workflow; shared steps inside a custom job are a composite action.**

### The glue: examples, skills and `llms.txt`

Three places make DA usable by people, and by AI coding agents, without reading every YAML file:

- **`examples/`** holds 26 copy-paste files, mostly callers for the workflows plus a couple of composite-action steps and a Dependabot config. The architecture doc calls them "the source of truth for thin callers. Always copy from here."
- **`AGENTS.md`** is a structured playbook with decision trees and pitfalls; `llms.txt` is the compact entry point.
- **`skills/`** holds checklists such as [`skills/docusaurus-docs-site/SKILL.md`](https://github.com/LLazyEmail/documentation-actions/blob/main/skills/docusaurus-docs-site/SKILL.md), which walks through standing up a new site end to end, and `skills/pr-hygiene`, which holds the rules that stop README conflict cascades.

The design principles list "agent-first" as point four: *structured docs, decision tables, and strict rules so coding agents succeed with minimal invention.* That's a practical choice, not a slogan. A lot of the PRs that call DA are opened by agents, and an agent that copies `examples/changelog.yml` gets it right far more often than one that writes a workflow from memory.

---

## A tour of the interesting workflows

Most of DA is ordinary wrapping of well-known actions. A few pieces are worth a closer look.

### Auto-rebase: keeping a busy list mergeable

**December 2026: auto-rebase moved to its own repository.** Auto-rebase started as one chore among many and became the most complex, fastest-changing part of DA. On 27 December 2026 we extracted it into [LLazyEmail/pr-rebase](https://github.com/LLazyEmail/pr-rebase), released as v1.0.0 the same day, together with the workflow that closes superseded PRs. aem switched both callers in [aem#587](https://github.com/LLazyEmail/awesome-email-marketing/pull/587). LLazyEmail repositories now call pr-rebase's auto-rebase workflow, mostly `reusable-auto-rebase.yml@v1`, with some using the longer `reusable-auto-rebase-prs.yml`, calling the composite action directly, or pinning a full commit SHA where the repository's rules require it. They still call DA for docs CI, deploys, changelogs and content checks. Only the two `atherdon` forks, assemblya and fuck-ecoflow, still call DA's own auto-rebase, through `LLazyEmail/documentation-actions/.github/workflows/reusable-auto-rebase.yml@v2`.

DA still ships its copy of auto-rebase, so those callers keep working. [`docs/plans/auto-rebase-separate-repository.md`](https://github.com/LLazyEmail/documentation-actions/blob/main/docs/plans/auto-rebase-separate-repository.md) records why we split it out: independent versions and releases, a smaller blast radius for DA releases, and a DA repository focused on docs-site and awesome-list CI. The logic below is the copy that remains in DA.

awesome-email-marketing gets a steady stream of "Add X to Deliverability & Testing Tools" PRs. Most of them touch the same `README.md` section, so as soon as one merges, the others fall behind `main` or conflict with it. The auto-rebase action ([`actions/auto-rebase/rebase.js`](https://github.com/LLazyEmail/documentation-actions/blob/main/actions/auto-rebase/rebase.js)) handles three cases.

**1. Behind `main`, no conflicts.** It calls GitHub's update-branch API, which does a merge update, not a rebase, and passes the head SHA it saw so it can't clobber a push that lands in the meantime:

```js
if (pr.mergeable_state === 'behind' || await behindWhileFailing(github, repo, pr, core)) {
  await github.rest.pulls.updateBranch({...repo, pull_number: number, expected_head_sha: pr.head.sha});
  message = 'Branch update requested (merge-base update, not git rebase)';
```

**2. Conflicts (`dirty`).** By default it **does not** force-push anything. With `report-conflicts: true` it runs a *throwaway trial rebase* in a temp directory, collects the conflicting file names and posts one comment per head SHA:

```js
const MARKER = sha => `<!-- auto-rebase-conflicts:${sha} -->`;
// One comment per head SHA, so push-triggered runs do not repeat themselves.
```

That hidden HTML marker matters. The example caller runs auto-rebase after every push to `main` and every six hours; aem itself now runs it every six hours and on manual dispatch. Without that marker a conflicting PR would collect a new comment on every run. Conflicts are also classified by type since v2.12.0 (`deleted-on-main`, `content`, `both-added` and others), and every run ends with an Overview table in the job summary.

**3. A real rebase.** Only when a maintainer dispatches the workflow with `rebase-conflicts: true`. (Since v2.20.0 there is also a separate manual `squash` option for a targeted dispatch.) Even then, the code refuses the two dangerous cases outright:

```js
if (push && ['main', 'master', pr.base.repo.default_branch].includes(pr.head.ref))
  throw new Error('Refusing to force-push a default/main branch');
...
if (git('rev-parse', 'HEAD^{tree}').trim() === git('rev-parse', `${base}^{tree}`).trim())
  throw new Error('Refusing to push a branch identical to its base');
git('push', '-q', `--force-with-lease=refs/heads/${pr.head.ref}:${pr.head.sha}`, 'head', `HEAD:refs/heads/${pr.head.ref}`);
```

The second guard comes from an org rule: never push a rebase that leaves a branch identical to `main`, because GitHub then treats the PR as having nothing to merge and closes it. The push uses `--force-with-lease` with an explicit SHA, so a contributor's new commit is never overwritten silently. Credentials go in through `GIT_CONFIG_*` environment variables, not the remote URL, and git hooks are disabled with `core.hooksPath=/dev/null`.

Between "do nothing" and "rebase it", DA gained a few opt-in ways to settle the boring conflicts. `generated-paths` takes `main`'s version of generated files such as a docs index, and `regenerate-command` can rebuild them. `supersede-union-paths` keeps both sides when two PRs only added entries to the same list. `delegate-bot-rebase` asks Renovate or Dependabot to rebase their own PRs. Also worth adding to a caller: `conflict-label` to label conflicting PRs, and `fail-on-skipped-conflicts`, because by default a sweep can finish green while skipped conflicts remain.

### The changelog release pipeline

DA releases itself the same way it asks consumers to work: no hand-made tags, no hand-edited changelog.

1. **Every PR adds one fragment** under [`.changelog/`](https://github.com/LLazyEmail/documentation-actions/tree/main/.changelog), a tiny Markdown file whose header says how far the version should move:

   ```markdown
   semver: minor
   type: Added
   `lychee-link-check` accepts an opt-in `update-existing-issue` input...
   ```

   `semver:` is required. Leave it out and CI fails "rather than guessing how far the version should move", as `.changelog/README.md` puts it. `type:` is optional and maps to a Keep a Changelog heading. `validate-changelog-entries.yml` requires an entry on every PR unless it carries a skip label (release PRs are exempt). Since v2.21.1, `AGENTS.md` also forbids hand-editing `CHANGELOG.md`.

2. **On every push to `main`**, `release-changelog-pr.yml` runs [`dottics/actions-changelog`](https://github.com/dottics/actions-changelog) in release mode. It folds the pending fragments into `CHANGELOG.md`, picks the highest bump, and opens (or refreshes) a `rel/vX.Y.Z` pull request titled `send-it(rel/vX.Y.Z)`.

3. **When a human merges the release PR**, `tag-release.yml` reads the newest version from `CHANGELOG.md`, creates an annotated `vX.Y.Z` tag, publishes a GitHub Release with that section as the notes, and moves the floating `v2` tag to the same commit.

Step 3 hides a lesson. The repo also has a separate `release.yml` that moves the major tag when a release is published. In practice it never ran for automated releases, and the header comment in `tag-release.yml` explains why:

> releases created with GITHUB_TOKEN do not trigger release.yml (GitHub will not start new workflows from GITHUB_TOKEN events).

So the tag move happens in the same job that creates the release. Events raised with `GITHUB_TOKEN` don't start other workflows. That's a deliberate guard against recursive runs, but it trips up almost everyone who builds a release pipeline from several workflows.

### Floating major tags and what `@v2` really means

Callers started on `@v1`; new ones use `@v2`. Every release moves the current major tag forward, so callers get fixes without editing anything, and a breaking change needs a new major. Since 23 November 2026, `v1` is frozen at v1.18.1.

Callers don't all choose the same kind of ref. awesome-newsletters and the two `atherdon` forks follow the floating `@v2`. aem pins all 13 of its DA callers to the exact release `@v2.20.1`, so it stays there until someone bumps it. A few older callers, such as those in free-email-templates-to-try, still use `@v1`. A fix merged to DA's `main` reaches anyone calling `@main` immediately, `@v2` callers after the release PR merges, and exact-release callers only when they update. When we fixed auto-rebase skipping `unstable` PRs in [DA#137](https://github.com/LLazyEmail/documentation-actions/pull/137), the fix existed for a while before it was released as v2.0.1 and reached aem, which then followed the floating major tag.

There's a nested version of the same trap. The reusable `reusable-link-check.yml` calls the composite `lychee-link-check@main`. Pinning the reusable workflow at `@v2` doesn't freeze the composite action.

v2.14.0 (23 November 2026) added a fix for that, described in [`docs/pinning.md`](https://github.com/LLazyEmail/documentation-actions/blob/main/docs/pinning.md). When the repository secret `RELEASE_PIN_TOKEN` is set, `tag-release.yml` creates one extra commit that rewrites DA's internal `@main` references to the new release tag, and points both the release tag and the major tag at that commit. `main` itself keeps `@main` so DA stays testable.

**That fix is not active yet.** `RELEASE_PIN_TOKEN` is still not set, so when the release job tagged v2.21.1 on 29 December 2026 (Kyiv time), it logged a warning and a dry run and tagged the `main` commit `788fc99` directly. Both `v2.21.1` and `v2` point there, and both still contain 22 internal references to `@main` across 15 files. Because a change to a composite action still reaches released tags immediately, **new behavior in DA is generally opt-in**.

### v2: short names, no behavior changes

The v1 names had grown long: `reusable-docusaurus-pages-deploy`, `reusable-awesome-entry-format-check`. [`docs/naming.md`](https://github.com/LLazyEmail/documentation-actions/blob/main/docs/naming.md) set out a migration:

1. Add short-name aliases as thin wrappers (`reusable-pages-deploy`, `reusable-entry-format`, `reusable-readme-sync`, and so on).
2. Keep the long names working for one major version, with deprecation notices.
3. Switch examples and docs to the short names.
4. Callers move to `@v2` when ready.
5. Remove the long names in v3.

**v2.0.0** (16 November 2026) is step 4. Its changelog entry is unusually honest: *"Prefer short-name aliases as the public surface. Long names remain supported but are deprecated and will be removed in v3. No behavior changes."* The major bump exists so the deprecation is visible, not because anything broke. There are now thirteen short-name aliases. Since v2.14.1, `scripts/gen-workflows.py` generates them from `workflows.manifest.yml`. It also generates the alias tables in `docs/naming.md` and `docs/deprecation.md`, and CI fails if generated files drift.

---

## How to adopt it

The happy path for a new Docusaurus site, condensed from the skill file:

1. **Allow reusable workflows** from `LLazyEmail/documentation-actions` in the org's Actions settings. If workflows commit back (changelog, docs index), also let Actions create pull requests.
2. **Pick a layout.** Use `website/` for awesome lists with a root README, or the repo root (assemblya, fuck-ecoflow). Every caller then sets the same `working-directory` and `cache-dependency-path`.
3. **Pin Node.** The default is 22. When a site needs another major, record it in `.nvmrc` and pass the same value as `node-version`, as assemblya does with Node 26.
4. **Copy callers from `examples/`**: start with `docs-suite.yml`, `docs-ci.yml` or `test-deploy.yml`, then `deploy-pages.yml`. Add `changelog.yml`, `link-check.yml` and `star-request.yml` as needed. For auto-rebase in an LLazyEmail repository, copy the caller from [pr-rebase](https://github.com/LLazyEmail/pr-rebase/blob/main/examples/auto-rebase-prs.yml).
5. **Land small draft PRs**, one caller each, and let auto-rebase keep the stack current.
6. **Pin `@v2`**, or a full SHA if you want the strongest supply-chain guarantee. Renovate keeps SHAs current. Check the ref in any example you copy: some still show `@v1` or `@main`.

Our adoption history in aem shows that order: `ci: adopt documentation-actions star-request` ([#362](https://github.com/LLazyEmail/awesome-email-marketing/pull/362)), then auto-rebase (#363), markdownlint (#364), lychee (#365), test-deploy (#366), Pages deploy (#367), then changelog, docs-index and the industry-leaders API (#368–#370). Each is a single small PR.

One counterexample is worth mentioning. aem's Pages deploy was moved back inline in [aem#396](https://github.com/LLazyEmail/awesome-email-marketing/pull/396) (`ci: restore inline GitHub Pages deployment`). After adoption, its `main` deploy runs ended in `startup_failure` with no jobs. The PR restored the historical workflow "rather than changing the shared workflow for other consumers". Shared workflows are a default, not a religion. When one repo is blocked, unblock it locally and investigate the shared version separately, without risking everyone else's deploys.

---

## Design decisions, and why

### "Opt-in, off by default", almost always

Several repos depend on DA, and DA's released workflows still call their composite actions at `@main`. Any default that changes behavior is a fleet-wide deploy. So almost every new feature arrives behind an input that defaults to the old behavior:

- `pass-if-links-in-docs` on the README sync check ([v1.18.0](https://github.com/LLazyEmail/documentation-actions/blob/main/CHANGELOG.md)): *"It defaults to false, so existing callers behave as before."*
- `rebase-conflicts` on auto-rebase: a real force-push needs a human to tick a box on a dispatch.
- `update-existing-issue` on the lychee report ([DA#139](https://github.com/LLazyEmail/documentation-actions/pull/139), released in v2.1.0): when it's off, you still get a new issue every week.
- `reusable-sync-feedback` ([v2.11.0](https://github.com/LLazyEmail/documentation-actions/releases/tag/v2.11.0)): a separate caller that tells contributors, fork PRs included, exactly which docs line to add when they change only the README. It keeps one comment and edits it in place.

One exception: v2.21.0 turned on a one-day cache for lychee results by default (`cache: true`), and `cache: false` forces a full check.

Arthur's wording for the rule, when we changed the sync-check script, was simply: *"we should not damage the other repositories."*

### Soft-fail where the outside world is involved

Link checking hits hundreds of third-party sites. Some are down, some rate-limit, some sit behind bot walls. The lychee action therefore defaults to `fail: false`, accepts `403` and `429`, writes a job summary, and opens an issue only on scheduled or manual runs. A contributor adding one link shouldn't get a red PR because a 2019 blog post went offline.

### Pin everything third-party to a SHA

The rule is that every external action is pinned to a full commit SHA with a version comment:

```yaml
uses: lycheeverse/lychee-action@e7477775783ea5526144ba13e8db5eec57747ce8 # v2.9.0
```

Renovate opens the bump PRs. CI runs `actionlint` and `yamllint` on every PR, plus 37 unit-test files (22 shell and 15 JavaScript) through `bash tests/run-unit.sh`. The linters don't enforce SHA pinning, though, and v2.21.1 has one gap: the two `actions/cache` steps added for the lychee cache use `@v4`.

### No fake secrets, no hidden write access

Workflows that push (changelog, docs-index, catalog API) need `contents: write`, and their callers pass `secrets: inherit`. Auto-rebase can use an optional `AUTO_REBASE_TOKEN`, a fine-grained token that lets updated branches trigger CI again. There are no placeholder tokens in the repo. If a workflow needs a secret that doesn't exist yet, the PR names it and stops.

### Keep the repo honest about itself

`docs/actions-index.md` is append-only. `MERGE_ORDER.md` was written on day two to land the first wave of PRs in the right order. `docs/troubleshooting.md` collects every failure we've actually hit. The repo documents itself as it goes, partly because most of the people (and agents) reading it arrive with a failing workflow and no context.

---

## Lessons learned (the expensive way)

Each of these cost at least one red run on a real repository.

**1. `mergeable_state` is a priority list, not a set.** GitHub reports one state per PR. When a PR is both behind `main` *and* has failing checks, you get `unstable`, not `behind`. With branch protection rules it can be `blocked`. Our auto-rebase checked for `behind` only, so the PRs most in need of an update (red because they were stale) were skipped with *"No update required (state: unstable)"*. The fix introduced in v2.0.1 compares the branch with its base directly when the state is `unstable` or `blocked` (shown here with the corrected API call from v2.6.0):

```js
const {data} = await github.rest.repos.compareCommitsWithBasehead({...repo, basehead: `${pr.base.ref}...${pr.head.sha}`});
return data.behind_by > 0;
```

That first fix still didn't work. It called `compareCommits`, but the Octokit version bundled with `actions/github-script` v7 expects separate `base` and `head` parameters, so the comparison returned 404. v2.6.0 switched to `compareCommitsWithBasehead` with the head SHA.

**2. Fork PRs get a read-only token.** A `pull_request` run from a fork can't comment, so `issues.createComment` returns 403. The README-only and sync-check workflows used to crash on that. Since v2.0.0 they log a warning and put the guidance in the job summary instead.

**3. Organization-owned forks can't be pushed to by maintainers**, even when "Allow edits by maintainers" is ticked. The workaround is a superseding PR from a branch in the base repo that keeps the author's `Co-authored-by` trailer. Since v2.6.0, opt-in `supersede-fork-prs` automates this: it never pushes to the fork and opens a draft PR whose body starts with `Supersedes #N`. If the contributor updates or rewrites their branch, the change is synced into the superseding PR and the contributor gets one thank-you comment per head SHA. GitHub's `Closes #N` doesn't close pull requests, so `reusable-close-superseded` closes the original when the superseding PR merges.

**4. Scheduled sweeps must be quiet.** The first auto-rebase sweep failed the run and commented every time it met a conflicting PR. Every six hours, forever. DA#109 changed the no-argument sweep to skip `dirty` PRs with a warning. Only an explicit dispatch with PR numbers fails loudly. That quiet default has its own cost: a green run can hide open conflicts. Since v2.16.0, callers can set `fail-on-skipped-conflicts: true` to make those conflicts visible.

**5. `pull_request_target` is being locked down.** In November 2026 GitHub started brownouts of its new default that blocks `pull_request_target`, which `star-request` relies on to comment on fork PRs. Runs were skipped with *"Workflows are being blocked due to a scheduled brownout of the default `pull_request_target` protection."* The fix is an org-level Actions event policy that allows `pull_request_target` for that one workflow path only. That's narrow by design.

**6. Tools tighten their security, and your config is suddenly "unsafe".** auto-changelog 2.7.0 started refusing in-repo config whose `output` escapes the working directory (GHSA-xpvr-2hvx-m8q4). aem had `"output": "../CHANGELOG.md"` in `website/.auto-changelog` and its changelog job failed on every merge. Its own script never used that key ([aem#426](https://github.com/LLazyEmail/awesome-email-marketing/pull/426)). Pinned dependencies don't protect you from this, because the fix arrived through a normal minor update.

**7. `${{ github.workspace }}` is empty when passed as a reusable-workflow input.** We tried `--root-dir ${{ github.workspace }}/website` in a caller's lychee args, and lychee received `--root-dir /website`. lychee-action `eval`s its args, so `"$GITHUB_WORKSPACE/website"` expands correctly on the runner ([aem#427](https://github.com/LLazyEmail/awesome-email-marketing/pull/427)).

**8. Config files must be found to be obeyed.** aem had a carefully commented `.lychee.toml` that lychee never read. lychee only auto-loads `lychee.toml`. Its excludes had been dead weight since the day it was added. Now it's passed explicitly with `--config`, and since v2.2.0 the shared workflow accepts it as the `config-file` input.

**9. Docusaurus links aren't file paths.** `/docs/strategy/lead-generation` and `./github-frameworks` are routes. To a file-based link checker they're missing files, and aem's weekly report had about 390 such false errors. `--root-dir`, `--fallback-extensions md,mdx` and `--index-files` map routes back to Markdown sources. In an offline run over aem's docs, the count dropped from 390 to zero. Since v2.2.0, setting `docusaurus-root` on `reusable-link-check` adds all three flags.

---

## What's next

The open roadmap lives in [DA#47](https://github.com/LLazyEmail/documentation-actions/issues/47). It includes validating the Docusaurus skill end to end on a fresh site, writing a full tutorial, a starter template so new sites don't need "copy-paste archaeology", and a clear Node 22 vs 24 decision for new sites. Setting `RELEASE_PIN_TOKEN` would make the next release pin its internal actions. The two `actions/cache` steps still need SHA pins. v3 will remove the long workflow names.

If you maintain more than two repos that share CI chores, the pattern carries over directly. Put the logic in one repository, keep callers thin, release with fragments and a floating major tag, and make every new behavior opt-in. Your future self, and the agent opening PRs at 3 a.m., will thank you.

---

*Sources and links: see [`documentation-actions-sources.md`](./documentation-actions-sources.md).*
