---
title: "Render Anything, Comment Once: How email-template-workflows Grew From an Email Action Into a Generic One"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [github-actions, ci, bash, html-email, devops]
series: repo-series
repo: https://github.com/LLazyEmail/email-template-workflows
---

# Render Anything, Comment Once: How email-template-workflows Grew From an Email Action Into a Generic One

*Part of a series on the repositories behind LLazyEmail. Our template packages ([render-template](./render-template.md), [template-runtime-display](./template-runtime-display.md), [generate-template](./generate-template.md)) all produce HTML files. This article is about the GitHub Action that builds those files on every pull request and puts them where a reviewer can see them.*

*Updated on 29 December 2026 for `main` at [`8d28a67`](https://github.com/LLazyEmail/email-template-workflows/commit/8d28a6748a1f899ca27ce82549e3286100960427), which is release v3.1.1. The verification trail is in the [sources file](./email-template-workflows-sources.md).*

---

## The hook: "looks fine on my machine" is not a review

Reviewing a change to an email template from a diff is close to impossible. A one-character change in a table attribute can move a whole column, and you will not see that in `git diff`. What a reviewer wants is the rendered HTML, built from the branch, one click away.

[email-template-workflows](https://github.com/LLazyEmail/email-template-workflows) is a reusable GitHub Action that does exactly that. The README describes it this way: it "installs your project's dependencies, renders static files with **whatever you already use** (an npm script, MJML, Maizzle, pandoc, a catalog CLI), uploads a browsable artifact, writes a job summary, and on a pull request posts or updates one comment."

It started on 13 September 2026 as an email-specific action that only worked for one npm script shape. Seven weeks later, on 3 November, v3.0.0 renamed it "Render Static Artifacts" and made the defaults neutral. Today `main` has 192 commits and 63 tracked files. This is the story of that generalization, and of the bash, tests and release automation that made it safe.

## What it is

It is a **composite action**: `action.yml` declares `using: "composite"` and runs 12 steps in the caller's job, skipping the optional ones. There is no Docker image and no compiled JavaScript bundle. The 388-line `action.yml` defines 38 inputs and 8 outputs, and the logic lives in `scripts/`: `render.sh` (445 lines), `detect-package-manager.sh` (165), `pr-comment.js` (146), `load-config.js` (101), `zip-artifact.sh` (45) and the release helpers.

It works "with **npm, yarn, pnpm and bun**, on Linux, macOS and Windows runners, in single-package repositories and monorepos." The short index in `llms.txt` draws the boundary: the action is not an email sender, a linter or a template library. It runs your build and publishes the result.

Five LLazyEmail repositories call it today. The guide in `docs/keeping-consumers-up-to-date.md` says all five pin `@v3`, but their current workflows show two styles:

| Consumer | Workflow | Reference used today |
|---|---|---|
| [render-template](./render-template.md) | `.github/workflows/sandbox.yml` | commit `8d28a67` (`# v3.1.1`) |
| [generate-template](./generate-template.md) | `.github/workflows/sandbox.yml` | commit `8d28a67` (`# v3.1.1`) |
| [template-runtime-display](./template-runtime-display.md) | `.github/workflows/generate.yml` | commit `8d28a67` (`# v3.1.1`) |
| postmark-transactional-template-simple | `.github/workflows/generate-templates.yml` | `@v3` |
| `_playing_with_lit` | `.github/workflows/render-email-action.yml` | `@v3` |

All five are on v3, and right now both styles resolve to the same commit. They will diverge with the next release: the floating tag moves automatically, while the commit pins wait for a dependency update.

## Architecture: three render modes, one pipeline

```text
Consumer workflow
  -> detect package manager -> set up Node / Bun / Corepack
  -> install dependencies -> optional prebuild
  -> scripts/render.sh
       -> load optional config -> command | build-command | build-script
       -> validate per-file output -> index.html, rendered.txt, job summary
  -> optional zip -> upload artifact -> create or update PR comment
  -> fail the job if fail-fast: false recorded failures
```

**Set up the toolchain.** Detect the package manager, set up Node (24 by default) or Bun, enable Corepack for yarn and pnpm, and configure a private registry if asked. Node 25 and later no longer ship Corepack, so the action installs it with npm when it is missing.

**Install and prebuild.** Install with the detected package manager, unless `skip-install` is set. Then run an optional command for shared code that has to build first. The default install does not enforce a frozen lockfile; consumers that want that set `install-command` to something like `npm ci` or `pnpm install --frozen-lockfile`.

**Render.** `scripts/render.sh` loads the optional config file and renders in one of the modes below. Because this happens in the eighth step, a config file cannot change the earlier setup or installation.

**Publish.** The same script writes a browsable `index.html` with file sizes, plus `rendered.txt` and, when needed, `failed.txt`. It appends a table to the job summary and optionally checks a size limit. With `zip-artifact: true`, `scripts/zip-artifact.sh` packs the directory, using `zip` or falling back to Python. The artifact is kept for 14 days by default.

There are three render modes. A config file is a fourth quick start in the README, but it is a way to configure any of the three.

**Command mode.** You have a CLI that renders a whole folder. The action runs it once and indexes whatever it produced:

```yaml
- uses: LLazyEmail/email-template-workflows@v3
  with:
    working-directory: .
    command: npx generate-template --all --out=generated
    artifact-directory: generated
```

Command mode requires `artifact-directory`. It indexes `*.html` at any depth unless `file-pattern` names other globs, such as `*.md` or `*.html *.json`, and it excludes `index.html`. It ignores the per-file build and validation inputs, so a validation step has to be part of the command itself.

**Script mode.** You have an npm script that takes an input and an output path:

```yaml
- uses: LLazyEmail/email-template-workflows@v3
  with:
    working-directory: .
    build-script: build-email
    input: src/welcome.md
    output: generated/welcome.html
    validate-script: ""
```

For several files, `templates` takes one `input:output` pair per line and ignores blank lines and comments. The line is split on the first colon, so paths cannot contain a colon.

**Build-command mode.** You have a tool that is not an npm script. The action runs your command once per file and passes the paths as environment variables:

```yaml
- uses: LLazyEmail/email-template-workflows@v3
  with:
    working-directory: .
    templates: |
      emails/welcome.mjml:dist/welcome.html
      emails/invoice.mjml:dist/invoice.html
    build-command: npx mjml "$FILE_INPUT" -o "$FILE_OUTPUT"
    validate-script: ""
    artifact-directory: dist
```

**Config file.** Any of the above, with the flags moved into `.render-config.yml` to keep the workflow short.

## How it works, step by step

### Finding the package manager

`package-manager: auto`, the default, "reads the `packageManager` field, then the lockfile (also in parent folders), then falls back to npm." Searching parent folders is what makes monorepos work. You can point `working-directory` at a package deep inside a workspace and the action still finds the root `pnpm-lock.yaml`. If one folder has several lockfiles, the priority is pnpm, yarn, bun, then npm; the nearest folder wins otherwise.

This script runs before Node is set up, so it uses only basic shell tools. Caching is off by default. `cache: auto` caches from the discovered lockfile for npm, yarn and pnpm, and leaves caching off for Bun. The action always passes `package-manager-cache: false` to `actions/setup-node`, which prevents setup-node from enabling its own cache when it sees a `packageManager` field.

This logic has its own script and a 166-line test file, because it is exactly the kind of code that breaks quietly.

### What the config file actually supports

The README says a config file's keys match action inputs and that explicit `with:` values win. In `scripts/load-config.js`, the accepted keys are a fixed map of 20 out of the 38 inputs. Unknown keys produce a warning and are ignored; invalid files fail the step.

The loader cannot see whether the caller wrote an input explicitly. It compares the current value with the default:

```js
// Explicit action input / environment wins. Only fill when unset or still default.
if (current !== undefined && current !== '' && current !== def) continue;
```

So a caller who explicitly sets `fail-fast: true` while the config file says `fail-fast: false` gets `false`. The YAML reader is also deliberately simple: one `key: value` per line, and it strips everything from a `#` onward, even inside quotes. JSON avoids that second limitation.

### Fitting any script's arguments

The original action assumed the build script took `--input` and `--output`. Real scripts do not agree on that, which was raised in issue [#21](https://github.com/LLazyEmail/email-template-workflows/issues/21), "Align render scripts with --input/--output (or stop requiring those flags)". The answer was to support every common style. `input-flag: --src` passes `--src <path>`, `input-flag: --src=` passes `--src=<path>`, and an empty flag passes the path positionally. Scripts that read environment variables need nothing at all, because `FILE_INPUT` and `FILE_OUTPUT` are always set.

Each package manager forwards arguments in its own way: npm needs `npm run <name> -- ...`, while yarn, pnpm and bun take the arguments directly after the script name. `extra-args` is split into a bash array on whitespace, without glob expansion or evaluation.

The test fixtures in `fixtures/consumer/` are tiny build scripts written for each style: `build-equals.js`, `build-positional.js`, `build-env.js` and `build-email.js`.

After each per-file build, the action runs `validate-command` or `validate-script`. The default validator is the consumer's `validate-email` script; if that script does not exist, validation is skipped with a warning. A build that exits successfully but leaves an empty or missing output file is also treated as a failure.

### Explaining failures in the annotation

When a render fails, the cause is usually buried in the log. [#26](https://github.com/LLazyEmail/email-template-workflows/pull/26) made `render.sh` capture the failed command's output and pick out the first line that looks like a cause:

```bash
line=$(grep -E 'error TS[0-9]+|Cannot find module|ERR_MODULE_NOT_FOUND|SyntaxError|TypeError|^Error:|error:' "$file" | head -1 || true)
```

That line is appended to the `::error::` annotation, which GitHub shows on the check summary. The PR gives a real example from a consumer:

```text
::error::render failed for scripts/render.ts: scripts/samples/hackernoon/hackernoon-data.ts(1,42): error TS2307: Cannot find module '../../../src/types.js'
```

A reviewer sees the missing module without opening the full log. The failure block also reprints the cause and the last 20 lines of output, followed by a short list of things to check. One trade-off: `run_captured` writes the command's output to a temporary file and prints it after the command ends, so the log does not show a long build's progress as it happens.

### Keep going, or stop

By default a failure stops the job. With `fail-fast: false`, the action "Renders the rest, uploads and comments, then fails the job at the end." That matters for repositories with many templates: one broken template should not hide whether the other fourteen still build. The final step of the action is what fails the job, after upload and comment. If every file fails, there is nothing to index and the render step exits immediately.

### One comment, updated in place

On a pull request, `scripts/pr-comment.js` posts a comment listing the rendered files, or updates it on the next push. It finds its own comment by a hidden HTML marker:

```js
const MARKER_PREFIX = '<!-- render-static-artifacts';
const LEGACY_MARKER_PREFIX = '<!-- email-template-workflows';
```

With `comment-key`, each key gets its own marker and its own comment, so two sets of files in one pull request do not overwrite each other. The legacy marker is still recognized, so upgrading from v2 updates the existing comment instead of adding a second one. Only comments written by bots are candidates, and each list stops at 100 files before pointing the reader to `index.html`.

Comments are treated as a convenience, not a requirement. The caller needs `pull-requests: write` to post one. HTTP 403 and 404 responses become warnings; other API errors still fail the step. Comments are always skipped for pull requests from forks, and the job summary works everywhere because it "Needs no token permission".

### The size check

Gmail clips messages larger than about 102 KB, which can hide the unsubscribe link. The action can warn about that with `size-limit-kb`. In v3 that check is off by default (`0`), and the README explains how to restore it: "Set `102` and `product-name: emails` for the old Gmail clipping warning." Going over the limit produces a warning, not a failure.

## Real examples from the history

### Day one: a self-test that could not pass

The first day included fixing basics such as adding `shell:` to composite run steps ([#6](https://github.com/LLazyEmail/email-template-workflows/pull/6)). [#12](https://github.com/LLazyEmail/email-template-workflows/pull/12) replaced a "dogfood" workflow that called the action on its own repository: "This repo has no `package.json` and no `src/newsletter.md`. Calling `LLazyEmail/email-template-workflows@v1` on itself cannot succeed and double-uploads artifacts." Its replacement was a metadata check. The workflow kept its old filename, `.github/workflows/render-email-template.yml`, but it is now named "Action metadata check" and runs `tests/check-action.py`, a 275-line static checker. The fixture consumer is used separately by the `Fixture render` workflow.

### The universal rewrite

[#25](https://github.com/LLazyEmail/email-template-workflows/pull/25), "Make the action universal: any package manager, any build tool", is the turning point. Its opening line names the problem: "The action only worked for npm projects whose build script takes exactly `--input` and `--output`." It added the four package managers, `build-command`, the flag styles, `prebuild-command`, private registries, `fail-fast: false`, the size warning, the job summary and `comment-key`.

It also fixed bugs that only show up across platforms: `extra-args` was glob-expanded by the shell, and "Windows `index.html` links used backslashes; scripts used `mapfile` (breaks on macOS bash 3.2); `bash -lc` could reset `PATH`."

And it moved the logic from inline YAML into `scripts/` with tests (126 assertions at the time), pinned every third-party `uses:` to a full commit SHA, and added CI on Linux, macOS and Windows. The PR was candid about its limits: "The new GitHub workflows (actionlint, yamllint, the fixture matrix, macOS and Windows) could not be run in my sandbox, so please check the CI results on this PR before merging."

### Releases that forgot to tag

The repository moved to `.changelog/` fragments and release PRs in [#36](https://github.com/LLazyEmail/email-template-workflows/pull/36), porting the pattern from [documentation-actions](./documentation-actions.md). Then the first release PR merged and nothing happened. [#39](https://github.com/LLazyEmail/email-template-workflows/pull/39) explains: "CHANGELOG has **2.4.0**, but there is **no `v2.4.0` tag or GitHub Release**. Floating `v2` still points at v2.3.0." The release workflow only ran on `release: published`, and nothing created the release. The fix added `tag-release.yml`, which tags and publishes from the newest `CHANGELOG.md` section and moves the floating major tag in the same job, because "`GITHUB_TOKEN` cannot trigger `release.yml`." Since then, releases have come from `send-it(rel/vX.Y.Z)` pull requests: #40, #45, #48, #50, #52 and #54, from v2.5.0 to v3.1.0, and #56 for v3.1.1.

### v3: admitting it is not about email

[#51](https://github.com/LLazyEmail/email-template-workflows/pull/51), `feat!: v3 generic public API`, starts with: "The action is no longer email-only. v3 makes that the public contract: neutral defaults, generic env vars, and a name that matches what it actually does." Its table of breaking changes:

| Area | v2 | v3 |
|---|---|---|
| Action name | Render Email Template | Render Static Artifacts |
| Env vars | `EMAIL_TEMPLATE_*` | `FILE_INPUT` / `FILE_OUTPUT` (old names still set) |
| `product-name` | `emails` | `files` |
| `size-limit-kb` | `102` | `0` (off) |
| `artifact-name` | `rendered-email` | `rendered` |

Most of the compatibility is kept: old environment variables are still exported, `html-*` outputs remain as aliases for `file-path` and `file-count`, and old comment markers are adopted. Consumers can stay on `@v2` and "see no change". The consumers that moved to v3 added explicit inputs to keep their old behaviour. template-runtime-display's `generate.yml` has a comment saying that explicit `product-name` and `size-limit-kb` settings "restore the v2 email defaults that changed in the v3 breaking release."

### Removing the cascade

[#31](https://github.com/LLazyEmail/email-template-workflows/pull/31) added a "callable cascade workflow" to open pin-bump PRs in every consumer. Eight days later, [#53](https://github.com/LLazyEmail/email-template-workflows/pull/53) removed it. The reason, as #53 summarizes issue #32: "cascade bumps need `CASCADE_TOKEN` (cross-repo write). That secret is easy to leave unset and over-scopes write access." The new guide reverses the direction: each consumer's own Renovate or Dependabot opens the update PR with its own token. "No secret is shared across repositories. Adding a new consumer never requires updating a central workflow or granting a PAT wider access."

### v3.1.1: checking the README's table of contents

The only release since the previous version of this article is v3.1.1, published on 21 December 2026. Eight commits changed 8 files, adding 404 lines and removing 10. The rendering code did not change.

[#55](https://github.com/LLazyEmail/email-template-workflows/pull/55), adapted from awesome-newsletters, added `scripts/check-readme-toc.mjs`, a 170-line script with no dependencies. It looks for a `## Table of Contents` section and compares its entries with the document's `##` and `###` headings. It reports missing headings, broken anchors, duplicate entries, wrong order, mismatched link text and broken in-page links elsewhere in the file, ignoring fenced code blocks. `.github/workflows/readme-toc-check.yml` runs it on Node 20 when the README or the checker changes. By default it only reports; `--strict` makes it exit with an error.

The same PR made a `.changelog/` fragment mandatory in `AGENTS.md`, `.github/copilot-instructions.md` and section 6b of `docs/ai-agent-rules.md`, including for documentation and internal CI changes, unless the PR carries a skip label.

## How the repository tests and releases itself

The repository has eight workflows in `.github/workflows/`.

| Workflow | Purpose |
|---|---|
| `ci.yml` | Lint and unit tests across operating systems |
| `fixture-render.yml` | End-to-end runs of the local action against `fixtures/consumer` |
| `render-email-template.yml` | Static metadata and documentation checks |
| `readme-toc-check.yml` | Report-only README table-of-contents check |
| `validate-changelog-entries.yml` | Require a valid changelog fragment on pull requests |
| `release-changelog-pr.yml` | Collect fragments into a release PR |
| `tag-release.yml` | Create the tag and GitHub Release and move the major tag |
| `release.yml` | Move the major tag for manually published releases |

`ci.yml` runs yamllint, shellcheck and actionlint, then runs unit tests on Ubuntu, macOS and Windows with Node 22 and 24. The macOS jobs repeat the detection and render tests with the system bash 3.2. On the current `main`, all seven CI jobs passed, as did all 13 jobs of [Fixture render](https://github.com/LLazyEmail/email-template-workflows/actions/runs/50760312319). That workflow calls the local action with `uses: ./`: five capability jobs, a package-manager matrix of seven combinations, and one job that checks detection and activation of pnpm. The keep-going job deliberately renders one missing file between two good ones and asserts that the good files survived and the action still failed.

A local run on Linux with Node 24 gave 31 passing package-manager assertions, 109 passing render assertions (with Yarn skipped because it was not installed), 14 passing comment assertions, 15 passing table-of-contents tests, and successful static, changelog and tag-release checks.

The release loop has three stages. `validate-changelog-entries.yml` runs `scripts/changelog-check.sh` and `dottics/actions-changelog` in validation mode. It exempts release branches and accepts the labels `no-changelog`, `skip-changelog` and `dependencies`. After merge, `release-changelog-pr.yml` opens or refreshes a release PR. Merging that PR starts `tag-release.yml`, which reads the newest version with `scripts/changelog-latest-version.sh` and extracts the notes with `scripts/changelog-section.sh`. The workflow is idempotent: an existing tag is not recreated, but a missing GitHub Release is still published. For v3.1.1 the whole sequence completed on 21 December, and both `v3.1.1` and the floating `v3` point at `8d28a67`.

## Relationship to documentation-actions and pr-rebase

Despite sharing build and release habits, email-template-workflows calls neither documentation-actions nor any other shared LLazyEmail workflow. All eight of its workflows are self-contained copies of ideas developed across the organization. Its changelog fragments came from documentation-actions #24, its tag-on-merge release from documentation-actions #27, and the comment at the top of `tag-release.yml` also credits generate-template's release loop.

On 27 December 2026, after this repository's last commit, the organization created [pr-rebase](https://github.com/LLazyEmail/pr-rebase) by extracting automated pull request rebasing from documentation-actions. A consumer such as template-runtime-display now calls both kinds of action for different jobs:

- `.github/workflows/generate.yml` uses email-template-workflows to render and publish files.
- `.github/workflows/auto-rebase-prs.yml` calls `LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml`, pinned to a commit of pr-rebase v1.0.0, to keep pull requests current.

The split did not change email-template-workflows. No tracked file there mentions pr-rebase, and the repository has no auto-rebase caller of its own. Adding a caller from pr-rebase's README would bring it onto the same rebase baseline as other LLazyEmail repositories. That is an optional next step, not something the rendering action needs.

## Design decisions and trade-offs

**Composite action and bash.** No build step, no `dist/` to commit, and the scripts are readable by anyone who knows shell. `AGENTS.md` forbids adding a build step or compiled code. The cost is bash portability: no `mapfile`, no namerefs, and explicit `|| return 1` inside functions called from an `if`. The answer was a three-OS test matrix plus shellcheck.

**Adapt to the project, not the other way round.** Three render modes, three flag styles and environment variables mean almost any existing build can be called without changing it. The cost is 38 inputs, which is why a config file, `AGENTS.md` and an agent playbook exist.

**Documentation is tested.** `tests/check-action.py` checks that every input has a description and an explicit default, that every input and output is documented in README.md, that third-party actions are pinned to a full commit SHA, and that every YAML example in the docs uses only real inputs. Its current run checked 23 pinned references, 28 YAML snippets and 46 relative links.

**Degrade instead of fail.** Missing comment permissions log a warning. Forks skip comments. The summary works without a token. A convenience feature does not break a build.

**Breaking changes on a new major, with aliases.** v3 changed defaults but kept the old names working, and v2 still exists for callers who never want to think about it.

**Pull, don't push, updates.** Consumer-side bots replaced a central cascade. It trades a single button for zero shared secrets.

## Current gaps

The checker verifies that documented inputs exist, but it accepts `@v1`, `@v2` and `@v3` in examples and does not compare the defaults quoted in prose. As a result, several guides still describe older versions:

- `AGENTS.md`, `docs/agent-playbook.md`, `llms.txt`, `.github/copilot-instructions.md` and `docs/real-world-example.md` still tell readers to pin `@v1`. That floating tag is at v1.5.0 from 9 October 2026.
- `AGENTS.md` lists `size-limit-kb=102` and `artifact-name=rendered-email` as defaults and expects a `### Rendered emails` comment. `llms.txt` likewise says the Gmail-clipping warning is on by default. None of these is true for v3.
- The release instructions in `AGENTS.md` and `CONTRIBUTING.md` still say to publish a GitHub Release manually after merging the release PR, although `tag-release.yml` does it automatically.
- `docs/REPO-METADATA.md` says the repository has no description and no releases, which is long out of date.

The new table-of-contents check found a similar problem on day one. The README has no `## Table of Contents` section at all, so the checker reports 17 findings: the missing section plus 16 headings absent from it. There are no broken in-page links. Because the workflow is report-only, its runs still pass.

Running the same workflow's test command, `node --test tests/readme-toc/`, fails on Node 24 because that version treats the directory as a module path. Naming the file explicitly, `node --test tests/readme-toc/check-readme-toc.test.mjs`, runs all 15 tests successfully. The workflow itself uses Node 20.

Another edge follows from the loader design above. A config file accepts `artifact-name`, but the loader expects that input's default to be empty, while `action.yml` passes `rendered`; the upload, zip and comment steps also read `action.yml`'s input directly. Setting `artifact-name` in a config file therefore has no effect when the action runs normally. Its workflow input remains the reliable way to name an artifact.

The working directory is another easy mistake: `working-directory` defaults to `generated`, a leftover from the original email workflow, so most callers need to set it to `.`. Finally, an existing `index.html` in the artifact directory is overwritten by the generated index.

## How to use it or contribute

**Use it.** Add a step after `actions/checkout`, pick a mode, and give the job `pull-requests: write` if you want the comment:

```yaml
permissions:
  contents: read
  pull-requests: write
steps:
  - uses: actions/checkout@v7
  - uses: LLazyEmail/email-template-workflows@v3
    with:
      working-directory: .
      command: npm run build
      artifact-directory: dist
      file-pattern: "*.html"
```

The `examples/` folder has eight ready workflows and a sample config file, including a pnpm monorepo, a matrix with one job per template, and a scheduled run with no pull request. `docs/real-world-example.md` walks through `_playing_with_lit`, which still renders 15 templates with one matrix job each. That consumer now uses `@v3` and disables comments, because fifteen jobs would otherwise overwrite one comment.

**Keep it updated.** Copy the Renovate or Dependabot snippet from `docs/keeping-consumers-up-to-date.md`. Renovate in the action's own repository only updates the action's own dependencies.

**Contribute.** `CONTRIBUTING.md` lists the local checks. Every change needs a `.changelog/` fragment, which CI validates, and every behaviour change needs a test. An AI agent adding the action to a repository should start with `docs/agent-playbook.md`, which includes "a table that maps log messages to fixes", while checking versions and defaults against `action.yml`.

## Lessons learned

1. **Generalize when the second user shows up.** v1 fit one script. Every new consumer that did not fit became an input or a mode.
2. **Rename when the name lies.** "Render Email Template" was rendering more than email. A major version with aliases made the honest name cheap.
3. **Put the cause in the annotation.** Grepping the log for the first `error TS` or `Cannot find module` line saves every reviewer a click.
4. **Test on the platforms you claim.** bash 3.2, Windows backslashes and `mapfile` only fail where they fail.
5. **Test your docs, including versions and defaults.** A static checker that compares README, examples and `action.yml` stops the most common drift, but the agent guides show what it misses.
6. **A release process is not done until it tags.** Changelog automation that never creates a release is a silent failure.
7. **Avoid cross-repo secrets.** Let each consumer pull updates with its own token.

## What's next

There was no open pull request on 29 December 2026. The only open issue is [#4](https://github.com/LLazyEmail/email-template-workflows/issues/4), Renovate's Dependency Dashboard. The useful next steps come from the gaps above:

- **Bring the agent guides to v3.** Update the recommended tag and defaults in `AGENTS.md`, the playbook and `llms.txt`, and tighten `tests/check-action.py` so new examples have to use the current major unless they are explicitly marked as legacy.
- **Finish the table-of-contents work.** Add a table of contents to the README, then switch the check to `--strict`, as `tests/readme-toc/README.md` already anticipates.
- **Make config files match their documentation.** Either support every input or state clearly which 20 a config file accepts.
- **Adopt the shared rebase workflow, if wanted.** A small caller for pr-rebase would keep future pull requests up to date automatically.
- **Retire v2 eventually.** v2, currently at v2.7.1, is kept so email users see no change. Every documented LLazyEmail consumer is already on v3.
- **More consumers outside LLazyEmail.** v3's neutral defaults and the `file-pattern` input exist so a docs site or component library can use the same action.

If your repository builds HTML, Markdown or any other static file, this action is a short way to get the output in front of a reviewer: one step, one artifact and one comment that updates itself.
