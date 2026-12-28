---
title: "Never Ask for a Rebase Again: How pr-rebase Keeps Every Open Pull Request Current"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [github-actions, git, ci-cd, devops, open-source]
series: repo-series
repo: https://github.com/LLazyEmail/pr-rebase
---

# Never Ask for a Rebase Again: How pr-rebase Keeps Every Open Pull Request Current

*Part of a series on the repositories behind LLazyEmail. The [documentation-actions article](./documentation-actions.md) covered the shared CI for our docs sites. This one is about the piece that grew too big to live there: the automation that keeps open pull requests up to date with `main`, reports conflicts, and rescues contributor PRs from forks.*

---

## The problem: a queue of PRs that fell behind

We keep a lot of pull requests open at once: agent-opened drafts, Renovate and Dependabot bumps, and contributor PRs on the awesome lists. Every merge to `main` leaves some of them behind. Some merge cleanly, some conflict, some come from forks our token cannot push to, and some are behind *and* failing, which hides that they are behind at all.

Doing this by hand does not scale. So the rule became: open PRs stay current with `main` automatically, conflicts are resolved keeping both sides where that is safe, and I only hear about a conflict that can't be resolved safely.

That automation started inside [documentation-actions](https://github.com/LLazyEmail/documentation-actions) (DA), the shared workflow repository for our docs sites. Over November and December 2026 it grew from "update behind PRs" into a full PR-hygiene system. On **27 December 2026** it moved into its own repository, [LLazyEmail/pr-rebase](https://github.com/LLazyEmail/pr-rebase). This article explains why, and walks through how it works from the caller down to the git commands.

---

## Why it was split out of documentation-actions

The case for the split is written down in DA's [`docs/plans/auto-rebase-separate-repository.md`](https://github.com/LLazyEmail/documentation-actions/blob/main/docs/plans/auto-rebase-separate-repository.md), merged in [DA#221](https://github.com/LLazyEmail/documentation-actions/pull/221) on 27 December. It calls auto-rebase "the most complex and frequently evolved piece inside `documentation-actions`" and lists four reasons to move it:

- isolate the high-change, high-complexity surface;
- allow independent versioning and release cadence;
- reduce the blast radius on documentation-actions releases;
- keep documentation-actions focused on docs-site and awesome-list CI.

The coupling was real: every auto-rebase fix shipped as a DA release next to unrelated docs-site changes. The guide still carries leftovers of that history: `docs/auto-rebase.md` says things like "Needs the DA release that adds it" and "pass it only after the `@v2` tag includes it". Those sentences describe DA releases, not pr-rebase releases.

The split happened in one morning (Kyiv time, UTC+2):

| Time (27 Dec 2026) | Event |
| --- | --- |
| 11:48 | Repository created |
| 12:00 | `f4550c0` bootstrap commit (`.gitignore`, `LICENSE`, a stub README) |
| 12:03 | `0924777` "feat: extract auto-rebase and close-superseded into standalone repository" (58 files, 5,623 insertions) |
| 12:06 | [#2](https://github.com/LLazyEmail/pr-rebase/pull/2) adds `renovate.json` |
| 12:09 | [#1](https://github.com/LLazyEmail/pr-rebase/pull/1), the extraction PR, merges |
| 12:11 | [#4](https://github.com/LLazyEmail/pr-rebase/pull/4), the release PR, merges as `d21107a`; `v1.0.0` is published and `v1` moves to it |
| 12:12 | A second release, `v.1.0.0` (with a dot), is published by hand on the same commit |

Callers followed the same day. [awesome-email-marketing#587](https://github.com/LLazyEmail/awesome-email-marketing/pull/587) switched at 12:23, and [content-marketing#217](https://github.com/LLazyEmail/content-marketing/pull/217) switched at 13:19, together with the same migration in `markdown-regex`, `awesome-newsletters`, `_trying_simple_tags`, and the LLazyEmail copies of `assemblya` and `fuck-ecoflow`.

Today `main` has 8 commits and 59 tracked files. The core is small: `rebase.js` is 690 lines, `supersede.js` is 257 lines, and `close.js` is 43 lines.

---

## The architecture in one picture

pr-rebase keeps DA's three layers, plus a root action for the GitHub Marketplace:

```mermaid
flowchart TB
  subgraph Caller["Caller repository"]
    C1[".github/workflows/auto-rebase-prs.yml<br/>triggers, permissions, inputs"]
    C2["close-superseded-prs.yml<br/>pull_request_target: closed"]
    C3["direct step:<br/>actions/auto-rebase@v1"]
  end
  subgraph PRR["LLazyEmail/pr-rebase"]
    S1["reusable-auto-rebase.yml<br/>(generated short-name alias)"]
    L1["reusable-auto-rebase-prs.yml<br/>concurrency: auto-rebase-repo"]
    A1["actions/auto-rebase<br/>rebase.js + supersede.js"]
    R1["action.yml (root, Marketplace)<br/>delegates to ./actions/auto-rebase"]
    S2["reusable-close-superseded.yml<br/>(generated alias)"]
    L2["reusable-close-superseded-prs.yml"]
    A2["actions/close-superseded<br/>close.js"]
  end
  C1 -->|workflow_call| S1 --> L1 -->|uses @main| A1
  C1 -.->|long name| L1
  C3 --> A1
  R1 --> A1
  C2 --> S2 --> L2 -->|uses @main| A2
  A1 -->|"update-branch, rebase, merge,<br/>supersede/pr-N, labels, comments"| GH["GitHub API + git"]
  A2 -->|"comment + close #N"| GH
```

### Entry points

| Entry point | What it is |
| --- | --- |
| `LLazyEmail/pr-rebase@v1` (root `action.yml`) | Marketplace-ready composite delegating to `./actions/auto-rebase` (24 inputs, checked by `tests/root-action.test.sh`) |
| `actions/auto-rebase` | The core composite action: branch updates, rebase, squash, supersede, conflict and failing-check reporting |
| `actions/close-superseded` | Closes PRs named by `Supersedes #N` when the superseding PR merges |
| `.github/workflows/reusable-auto-rebase.yml` | Short-name alias for the long workflow |
| `.github/workflows/reusable-auto-rebase-prs.yml` | Long-name reusable workflow that runs `actions/auto-rebase` |
| `.github/workflows/reusable-close-superseded.yml` / `reusable-close-superseded-prs.yml` | The same pair for close-superseded |

The aliases are generated, not maintained by hand. [`workflows.manifest.yml`](https://github.com/LLazyEmail/pr-rebase/blob/main/workflows.manifest.yml) is the single source of truth, and [`scripts/gen-workflows.py`](https://github.com/LLazyEmail/pr-rebase/blob/main/scripts/gen-workflows.py) (458 lines) writes the aliases and input pass-through blocks from it. `tests/gen-workflows.test.sh` and `tests/short-name-aliases.test.sh` fail CI on drift or on an alias missing an input or secret. The alias exposes 21 inputs plus the `AUTO_REBASE_TOKEN` secret; the workflow sets the token itself to `secrets.AUTO_REBASE_TOKEN || github.token`.

One cost of the alias is in the check names: a caller of the short name sees one more level, for example `rebase / call / auto-rebase` instead of `rebase / auto-rebase`. If branch protection requires the old name, the rule has to change when the caller switches.

### The thin caller

A caller keeps only triggers, permissions and inputs. content-marketing is the one caller that uses the composite action directly:

```yaml
permissions:
  contents: write
  pull-requests: write
  checks: read
  statuses: read

jobs:
  rebase:
    name: auto-rebase
    runs-on: ubuntu-latest
    timeout-minutes: 15
    concurrency:
      group: auto-rebase-${{ github.repository }}
      cancel-in-progress: false
    steps:
      - name: Attempt to update branches of open PRs
        uses: LLazyEmail/pr-rebase/actions/auto-rebase@v1
        with:
          comment-on-update: true
          conflict-label: has-conflicts
          fail-on-skipped-conflicts: true
          report-failing-checks: true
          failing-checks-label: checks-failing
          github-token: ${{ secrets.GITHUB_TOKEN }}
```

Most callers use the reusable workflow with `secrets: inherit`.

---

## How a sweep works, step by step

### Triggers and the queue

Callers typically run on a 6-hourly schedule and on `workflow_dispatch`; several also run on every push to `main`. The dispatch inputs target specific PRs (`pr-numbers`) and opt in to a real rebase (`rebase-conflicts`).

Inside `reusable-auto-rebase-prs.yml`, the single job `auto-rebase` declares:

```yaml
concurrency:
  group: auto-rebase-${{ github.repository }}
  cancel-in-progress: false
```

Runs for the same repository are serialized and a running sweep is never cancelled. A burst of merges queues behind the current run instead of racing it; the docs put it as "Concurrent runs are serialized per repository; a burst of merges queues at most one pending run."

### Reading each PR

The action selects the PRs in `pr-numbers` (validated, de-duplicated) or every open PR, and processes them one at a time. For each one, `details()` re-reads the PR until GitHub has computed mergeability: up to six attempts, two seconds apart, then "Mergeability remained unknown after six attempts; retry later". One failed PR fails the job, but later PRs are still processed.

### Which PRs get updated: behind, unstable, blocked, clean

GitHub's `mergeable_state` is the main signal, and it has a trap: `unstable` (failing or pending checks) or `blocked` (for example a missing review) is reported *ahead of* `behind`. So a PR that is behind `main` and also failing is never marked `behind`. The code says it plainly:

```js
// GitHub reports "unstable" (failing checks) or "blocked" ahead of "behind", so a PR that
// is behind its base and also failing is never marked "behind". Compare directly for those.
async function behindWhileFailing(github, repo, pr, core) {
  if (!['unstable', 'blocked'].includes(pr.mergeable_state)) return false;
  ...
    return (await compare(github, repo, pr)).behind_by > 0;
```

The decision for each PR, in order:

1. **Bot PRs, if `delegate-bot-rebase` is on.** A Renovate or Dependabot PR that is `dirty`, `behind`, or `unstable`/`blocked` and behind is handed back to its bot (see below).
2. **`behind`, or `unstable`/`blocked` and behind its base.** The action calls GitHub's update-branch API with `expected_head_sha`. That is a merge of the base into the PR branch, not a git rebase, and it never force-pushes. The summary says so: "Branch update requested (merge-base update, not git rebase)".
3. **`dirty` fork PR with `supersede-fork-prs`.** The supersede flow runs.
4. **`dirty` same-repo PR in a sweep, with `generated-paths` or `supersede-union-paths`.** If a local merge resolves every conflict with those opt-in resolvers, the merge commit is pushed (no force-push).
5. **Any other `dirty` PR.** With `report-conflicts`, a trial rebase lists the conflicting files and the PR gets one comment per head SHA. In a plain sweep with no `pr-numbers`, the PR is skipped, and `list-skipped-conflicts` (default `true`) names the conflicting files from a throwaway local merge. In a targeted run without `rebase-conflicts`, it fails with "Conflicts require opt-in rebase-conflicts mode". With `rebase-conflicts`, the rebase path runs.
6. **Everything else, including `clean`.** "No update required (state: ...)". Clean PRs are left alone, so a merge to `main` does not re-run CI on every open PR.

There is a second subtlety. GitHub only reports `behind` when branch protection requires branches to be up to date. Without that rule, a PR that is behind reads `clean` and is left alone, because it is still mergeable.

The comparison had a bug worth remembering. The action passed a single `basehead` value to `repos.compareCommits`, which expects separate `base` and `head`, so every comparison requested `/compare/...` and got a 404, and `unstable` or `blocked` PRs that were behind were never updated. The fix calls `compareCommitsWithBasehead` with `<base>...<head SHA>`, which also works for fork PRs and branch names containing `/`.

### Making skipped conflicts visible

A sweep skips conflicting PRs on purpose: rebasing without approval rewrites history, and a comment every six hours is noise. The side effect is that a run can be green while a PR sits in conflict, as happened with content-marketing [#163](https://github.com/LLazyEmail/content-marketing/pull/163) on 28 November 2026.

The answer is a set of opt-in switches, and most callers turn them on:

| Want | Input |
| --- | --- |
| A label on conflicting PRs, removed when resolved | `conflict-label: has-conflicts` |
| One comment per head SHA listing conflicting files | `report-conflicts: true` |
| A red run while any PR is left conflicting | `fail-on-skipped-conflicts: true` |
| Warnings, a "Checks not green" summary column and a label for PRs with red checks | `report-failing-checks: true`, `failing-checks-label: checks-failing` |

Every run also writes an **Overview** table in the job summary, one row per PR.

---

## Conflict resolution

### Naming the conflict

When git stops on a conflict, the action reads `git status --porcelain=v1 -z` and maps the unmerged codes (`UU`, `AA`, `DD`, `AU`/`UA`, `DU`, `UD`) to a type. `DU` and `UD` flip meaning between a rebase and a merge, because "ours" and "theirs" swap. The `-z` matters: without it git quotes non-ASCII paths as octal escapes, and some of our docs are in Ukrainian. Each type gets a human sentence, for example "`main` deleted this file; the PR still edits it", as in awesome-email-marketing #457, which edited a workflow that #456 had deleted on `main`.

### The rebase path

`rebase-conflicts: true` is opt-in and rewrites history, so it is meant for targeted dispatches with owner approval. The git session runs in a temporary directory with hooks disabled (`-c core.hooksPath=/dev/null`), passes the token as a git `http.extraheader` rather than in the remote URL, and stops if the head moved since the PR was read. It refuses to force-push `main`, `master` or the default branch, and refuses to push a tree identical to the base. Before rebasing it checks `behind_by`, because a branch that already merged `main` can still fail a replay on adjacent lines; `behind_by: 0` logs "Already up to date with main; no rebase needed". The push uses an explicit lease: `--force-with-lease=refs/heads/<branch>:<sha>`.

If the rebase stops, each conflicting commit is checked against the enabled resolvers. A step is only auto-resolved when **every** conflict in it is resolvable; otherwise the rebase is aborted and the files are listed with their types.

### The opt-in resolvers

| Resolver | Input | What it does |
| --- | --- | --- |
| Deletions on the base | `resolve-deleted-on-main` (paths: `resolve-deleted-paths`, default `.github/workflows/**`) | Accepts the base branch's deletion of a file the PR only modified. Never the reverse. Dropped files are listed in a PR comment |
| Generated files | `generated-paths`, optional `regenerate-command` | Takes the base branch's version of a generated file, because the base regenerates it after merge. A sweep merge-updates a same-repo PR whose conflicts are all in these files |
| Union of additions | `supersede-union-paths` | Keeps both sides of a content or both-added conflict, only when each side is addition-only compared with the merge base |
| Merge fallback | `merge-fallback` | After a conflicting rebase, if GitHub says the PR is mergeable, does a merge update instead; with the resolvers above, also tries a local merge when GitHub says it is not |

The union check is strict: `onlyAdded()` requires every line of the merge-base version to still be present, in order, on each side. If either side edited or deleted a line, the union is skipped. That fits awesome lists, where two PRs usually just append entries to the same README.

Generated files came from a real failure: on 27 November 2026 a fuck-ecoflow sweep went red because three PRs had each committed their own copy of `docs/pages-index.md`, which a job rewrites on `main` after every merge. `regenerate-command` can rebuild such files after the update; it runs without tokens or `INPUT_*` variables, commits only `generated-paths` files, and never runs for fork PRs.

### Bot PRs

A plain rebase is the wrong tool for Renovate and Dependabot: they regenerate lockfiles, and in markdown-regex four Renovate PRs conflicted on the same `pnpm-workspace.yaml` lines. With `delegate-bot-rebase: true`, the action ticks Renovate's rebase checkbox or comments `@dependabot rebase` once per head commit. The PR is reported as delegated, never as a failure.

### Manual squash

`squash: true` is a separate manual option. It refuses to run without `pr-numbers`, skips fork PRs, soft-resets the PR's commits onto the base, creates one commit, and force-pushes with the same SHA lease. Sweeps never use it.

---

## Fork PRs: supersede instead of rebase

A PR from a fork is often impossible to fix in place. The default `GITHUB_TOKEN`, and most app tokens, cannot push to a fork, and when the fork PR conflicts, GitHub's update-branch API refuses it. The answer, requested on 18 November 2026, is to open a new PR in the base repository that starts with `Supersedes #N` and links the original.

With `supersede-fork-prs: true`, `supersede.js` does this:

1. It fetches the contributor's commits from the **base** repository's `refs/pull/<N>/head`. The fork is never contacted, nothing from the PR is executed, and hooks are disabled.
2. It creates `supersede/pr-<N>` from the base branch and cherry-picks the contributor's non-merge commits with `-x`. Original authors are kept, and the PR author gets a `Co-authored-by: <login> <<id>+<login>@users.noreply.github.com>` trailer.
3. It opens a PR, a draft unless `supersede-draft: false`, titled `<original title> (supersedes #N)`. The body starts with `Supersedes #N`, links the original, and ends with a hidden `<!-- supersede-of:#N head:SHA -->` marker recording which contributor commit is included. The original PR gets a welcome comment with a link.
4. On later runs it reuses the open supersede PR. New contributor commits are fast-forwarded onto the branch, and a behind supersede PR gets a merge update. It never force-pushes.
5. If the contributor rewrote their branch (rebase, amend or squash), the old commits can't be fast-forwarded. The action takes the contributor's current net change, applies it to the base, and records it as one `Sync with #N after the contributor rewrote the branch` commit whose parents are the old supersede head and, if needed, the base. The push is still a fast-forward.
6. Whenever new or rewritten commits are synced, the contributor gets **one** thank-you comment on their PR per head SHA. The wording is the `supersede-sync-message` input, with `{author}`, `{sha}`, `{supersede}` and `{number}` placeholders. The default reads: "Thanks for the update @{author}! Your updated branch ({sha}) was synced into #{supersede}, and you're still credited as co-author. Nothing to do on your side; this PR will be closed when #{supersede} merges."

A new branch is created with a lease that requires it not to exist yet, and an existing branch only ever gets a normal push. If a cherry-pick conflicts outside `supersede-union-paths`, nothing is pushed, the original PR gets one comment per head SHA for a maintainer, and the run logs "Needs a maintainer" without going red; real API or permission errors still fail the job.

The companion action closes the loop. GitHub's `Closes #N` keyword closes issues, never pull requests. `close-superseded` runs when a PR is merged, reads lines that start with `Supersedes`, and comments and closes each open PR named there. It never checks out PR code, so its caller can safely use `pull_request_target`.

Among current callers, only awesome-email-marketing turns this on, with `supersede-fork-prs: true` and `supersede-union-paths: 'README.md website/docs/**/*.md'`, plus a `close-superseded-prs.yml` calling `reusable-close-superseded.yml@v1`.

---

## AUTO_REBASE_TOKEN vs GITHUB_TOKEN

The reusable workflow passes `github-token: ${{ secrets.AUTO_REBASE_TOKEN || github.token }}`. The fallback works, but it has two limits.

**CI after an update.** GitHub does not start new workflow runs for events created with `GITHUB_TOKEN`. A branch update, a rebase push, or a newly opened supersede PR made with `GITHUB_TOKEN` therefore does not trigger `pull_request` CI, and required checks can stay stale or missing. A push made with `AUTO_REBASE_TOKEN`, a fine-grained PAT or a GitHub App token, counts as a normal push and re-triggers CI.

**Check names.** `report-failing-checks` reads check runs and commit statuses to name the red checks. The reusable workflow's `GITHUB_TOKEN` only has `contents: write` and `pull-requests: write`, and the workflow cannot request `checks: read` or `statuses: read`: adding them would break existing callers that don't grant them. Without those permissions the action falls back to `mergeable_state`, and only treats `unstable` as red, which also counts pending checks. A direct composite-action caller can grant those permissions itself, which is what content-marketing does, so it gets check names with `GITHUB_TOKEN`.

The docs list Contents, Pull requests and Issues read/write, Checks and Commit statuses read, and Workflows write if PRs edit `.github/workflows/**`. The last one matters in practice: recent awesome-newsletters runs failed to update fork PRs that touch `.github/workflows/auto-rebase-prs.yml`.

As of 29 December 2026, none of the caller repositories I checked (awesome-email-marketing, markdown-regex, template-runtime-display, content-marketing, awesome-newsletters, _trying_simple_tags and the LLazyEmail copies of assemblya and fuck-ecoflow) has a repository Actions secret, and the organization has none either. awesome-email-marketing does have an environment named `AUTO_REBASE_TOKEN`, created on 20 November 2026, but it holds no secrets, and its caller does not reference an environment. So today callers run on `GITHUB_TOKEN`.

---

## Releases, pinning and security

pr-rebase reuses DA's release loop, modelled on generate-template's publish-on-merge flow: each PR adds a `.changelog/` fragment, a merge to `main` opens a release PR, and merging that PR makes `tag-release.yml` tag `vX.Y.Z`, publish the release and move `v1`.

Third-party actions are pinned to full commit SHAs with a version comment, for example `actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1` and `actions/github-script@3a2844b7e9c422d3c10d287c895573f7108da1b3 # v9.0.0`. Renovate keeps them current.

The repository's own internal references are a different story. On `main`, the reusable workflows call `LLazyEmail/pr-rebase/actions/auto-rebase@main` and `actions/close-superseded@main`, so `main` stays testable. At release time, if `RELEASE_PIN_TOKEN` is set, `tag-release.yml` runs `scripts/pin-release-refs.sh vX.Y.Z` on a detached checkout, rewriting those `@main` references to `@vX.Y.Z`, commits that on top, and tags the new commit without pushing to `main`. `GITHUB_TOKEN` can't push a commit that changes `.github/workflows/`, hence the separate token with Contents and Workflows write.

`RELEASE_PIN_TOKEN` was not set when `v1.0.0` was cut. So `v1.0.0`, `v1` and the extra `v.1.0.0` all point at `d21107a8e832694916967900df1aedb041fa0e50`, the `main` merge commit, where the workflows still say `@main`. [Issue #5](https://github.com/LLazyEmail/pr-rebase/issues/5) spells out the impact: callers pinned to `@v1`, `@v1.0.0`, or even the commit SHA, still run the action code from `main`, and any change merged to `main` reaches them before a release is cut. template-runtime-display pins exactly that way:

```yaml
uses: LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml@d21107a8e832694916967900df1aedb041fa0e50 # v1.0.0
```

The SHA pin protects the workflow YAML, but not the action code it loads. The docs hint at the trade-off: "The action loads from `@main`, so the fix applies to every caller without a new release." Convenient, but not what a pin promises.

Otherwise the action never runs untrusted PR scripts, disables git hooks, and the supersede flow never contacts the fork. `SECURITY.md` says release tags pin a version, which, because of #5, is not yet true for reusable-workflow callers.

---

## Callers across the organization

I checked `.github/workflows/auto-rebase-prs.yml` on the default branch of every non-archived LLazyEmail repository, plus the two atherdon forks:

| Repository | Entry point | Notable options |
| --- | --- | --- |
| awesome-email-marketing | `reusable-auto-rebase.yml@v1` | `supersede-fork-prs`, `supersede-union-paths`, `merge-fallback`, `resolve-deleted-on-main`, `fail-on-conflict: false`, labels, failing checks; has `close-superseded-prs.yml` |
| markdown-regex, _trying_simple_tags | `reusable-auto-rebase.yml@v1` | push to `main`, `report-conflicts`, `delegate-bot-rebase`, labels, failing checks |
| template-runtime-display | `reusable-auto-rebase.yml@d21107a… # v1.0.0` | same options as markdown-regex |
| awesome-newsletters, one private repository | `reusable-auto-rebase.yml@v1` | labels, `fail-on-skipped-conflicts`, failing checks |
| LLazyEmail/assemblya, LLazyEmail/fuck-ecoflow | `reusable-auto-rebase-prs.yml@v1` (long name) | defaults |
| content-marketing | `actions/auto-rebase@v1` (composite) | `checks: read`, `statuses: read`, explicit `GITHUB_TOKEN` |
| atherdon/assemblya, atherdon/fuck-ecoflow | still `documentation-actions` `@v2` | not migrated |

Onboarding is short: copy [`examples/auto-rebase-prs.yml`](https://github.com/LLazyEmail/pr-rebase/blob/main/examples/auto-rebase-prs.yml), grant `contents: write` and `pull-requests: write`, and add `AUTO_REBASE_TOKEN` if updated branches should re-run CI.

---

## Tests

`tests/run-unit.sh` runs 11 JavaScript and 7 shell test files, covering targeted updates, conflicts, supersede, union merges, generated paths, bot delegation, the generator, aliases, and release pinning. I ran the suite locally on `main` at `d21107a`, and every file reported ok. CI adds yamllint 1.38.0 and actionlint 1.7.12.

---

## Design decisions and lessons learned

1. **Merge by default, rebase only on request.** The normal update is GitHub's update-branch, a merge commit with no force-push. Real rebases rewrite history and need approval.
2. **Opt-in, off by default.** Every resolver and loudness switch keeps the old behaviour unless a caller asks, so adding a caller never surprises it.
3. **Leave clean PRs alone.** Only PRs that need it are touched, so a merge doesn't re-run CI everywhere.
4. **Never push to a fork.** Superseding replays commits inside the base repository and keeps the contributor credited.
5. **GitHub's merge state is a priority list, not a set of flags.** `unstable` and `blocked` hide `behind`, so "is it behind?" needs a direct comparison.
6. **A green automation run can hide a stuck PR.** Summaries, labels and opt-in red runs exist because of exactly that.
7. **Dependency bots should rebase their own PRs.** They regenerate lockfiles; a line-based rebase can't.
8. **A pin is only as strong as its weakest reference.** A SHA-pinned workflow that loads `@main` is not pinned.

---

## What's next

Grounded in the repository as of 29 December 2026:

- **Configure `RELEASE_PIN_TOKEN`** ([#5](https://github.com/LLazyEmail/pr-rebase/issues/5)): create a fine-grained PAT or app token with Contents and Workflows write, add it as a secret, cut the next patch release, and check that the tag rewrites `actions/*@main` to the release tag. Optionally clean up the extra `v.1.0.0` tag and release.
- **Set up `AUTO_REBASE_TOKEN` for callers.** No caller currently has the secret, so bot updates don't re-trigger `pull_request` CI and reusable-workflow callers can't name failing checks. The token also needs Workflows write where PRs edit workflow files.
- **Fix documentation drift.** The README input table lists `list-skipped-conflicts` with default `false`, while the action, the workflows and `docs/auto-rebase.md` say `true`. The guide still refers to DA releases and `@v2`. Both examples call the long workflow names, while `docs/naming.md` prefers the short ones.
- **Add an `AGENTS.md`.** The repository has none; contribution rules live in `CONTRIBUTING.md` and `skills/pr-hygiene/SKILL.md`.
- **Finish the rollout.** Several active repositories have no caller yet, and the atherdon forks still call `documentation-actions@v2`. Draft PR [#6](https://github.com/LLazyEmail/pr-rebase/pull/6) proposes a staged plan.

If you maintain many repositories with many open PRs, the pattern carries over: update by merge unless someone approves a rebase, compare directly when the forge's status hides "behind", keep every automatic resolution opt-in and conservative, and never push to a contributor's fork.

---

*Sources and links: see [`pr-rebase-sources.md`](./pr-rebase-sources.md).*
