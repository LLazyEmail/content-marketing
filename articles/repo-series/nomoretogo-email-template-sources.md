# Sources: nomoretogo_email_template article

All facts in [`nomoretogo-email-template.md`](./nomoretogo-email-template.md) come from these files, PRs, issues and runs. Measured on 29 December 2026 (Kyiv time) at nomoretogo_email_template `main` = `5e67718f` (merge of #637, 28 December 2026).

## Repository

- Repo: https://github.com/LLazyEmail/nomoretogo_email_template (public, MIT, not archived, created 2022-06-07)
- First commit: 2022-06-07 (`1a2991bf Initial commit`); 1,332 commits on `main`; 237 pull requests in total; 430 issues in total, 42 open
- Commits by year on `main`: 886 in 2022, 424 in 2023, 22 in 2026 (`git log --format=%ad --date=format:%Y | sort | uniq -c`)
- Last commit of the 2022–2023 build period: `16c30b9e` ("cleaning package", 2023-03-12). Between then and October 2026, `main` only received Dependabot bumps (for example `8fab7928`, `4562a927`, `d4e49435`, `d224f68b`)
- Nx workspace: `85b7656b` ("installing nx workspace again", 2023-02-19)
- 2026 commits: `eaaf63c2` (Node 22/24/26 LTS, engines >=20, 2026-10-29), #635 and #636 (markup-generator 4), #637 (markup-generator ^4.1.0, merged 2026-12-28), `ac2588e1` (#638, nmtg-typo heading attributes, 2026-11-03), `54ebb5d0` (#639, drop expired Nx Cloud runner, document CI, 2026-11-16)
- Tracked files: 371 in total, 248 under `template/`, 89 under `100 OLD MAIN/`, 19 under `data/`; 19 lockfiles (`git ls-files`)

## Files quoted or described

- Root README (package list, "delete this module later", removed tests note, CI table, "Examples of source.md files" links to `data/source.md`, `data/source-wrapped-recipes.md`, `data/source-front-matter.md`, which do not exist on `main`): https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/README.md
- Root manifest (scripts forward to `template/`, engines >=20): https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/package.json
- `.nvmrc` (24): https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/.nvmrc
- Original email in the gallery: https://github.com/LLazyEmail/free-email-templates-to-try/tree/main/01%20Food%20%26%20Recipes/nmgt
- Data files: https://github.com/LLazyEmail/nomoretogo_email_template/tree/main/data (`01-source.md`, `02-source-wrapped-recipes.md`, `03-source-front-matter.md`, `04-source.mdx`, `05-source-weekly-menu.md`, `body.html`, `startTemplate.html`, `structure.xls`, `images/`)
- Legacy folder: https://github.com/LLazyEmail/nomoretogo_email_template/tree/main/100%20OLD%20MAIN
- Nx workspace config (default task runner, `libsDir: packages`): https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/nx.json
- Path aliases: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/tsconfig.base.json
- Workspace manifest and scripts: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/package.json
- Lockfiles: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/package-lock.json (markup-generator 4.1.0, html-typography-tags 5.0.0) and https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/yarn.lock (markup-generator 4.0.0)
- Display exports: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/display/src/index.ts
- Display config (recipes, title, social links, footer data): https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/display/src/config.ts
- Display content: https://github.com/LLazyEmail/nomoretogo_email_template/tree/main/template/packages/display/src/content (`content.ts`, `weekly.ts`, `_recipes.ts`, `instruction.ts`, `support-amazon-fresh.ts`; `static.ts` is empty)
- Display methods: https://github.com/LLazyEmail/nomoretogo_email_template/tree/main/template/packages/display/src/methods (`main.ts` lines 5 and 12 set head and footer to `'xxx'`; `footer.ts` computes `result` with the support block but exports only `footerHTMLString`)
- `strongComponent(string)` in layout-weekly, line 15: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/layout-weekly/src/recipe/title.ts (same line at `bec0b4c7`, 2023-03-02)
- Recipe rows: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/layout-weekly/src/recipe/container.ts, https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/layout-weekly/src/recipe/row.ts, https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/layout-weekly/src/recipe/recipe.ts
- Weekly menu container: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/layout-weekly/src/weekly-menu/container.ts
- `strongComponent` expecting `{ attributes, content }`: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/html-typography-tags/src/components/strong.ts
- `imageLink` passing a stringified attribute string to `linkComponent`: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/html-typography-tags/src/components/imageLink.ts
- `strongComponent(title)` in inner, line 41: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/inner/src/components/supportSection/supportComponent.ts
- Heading fixed to pass attributes: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/nmtg-typo/src/components/heading.ts
- `mainComponent` checks and document wrapper: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/outer/src/components/mainComponent.ts
- Head with embedded base64 font: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/packages/outer/src/components/head/blobHead.ts
- Write scripts: https://github.com/LLazyEmail/nomoretogo_email_template/tree/main/template/packages/write/src (`02_body.js` default import, `05_main.js` imports `MainHTMLString`, `writeFileParticle.js` shim over `writeGeneratedFile`)
- App entry: https://github.com/LLazyEmail/nomoretogo_email_template/blob/main/template/apps/full-template/src/main.ts
- Workflows: https://github.com/LLazyEmail/nomoretogo_email_template/tree/main/.github/workflows (`node.js.yml`, `eslint.yml`, `codeql-analysis.yml`, `todo.yml`)

## npm packages

Versions read with `npm view <pkg> version` and from `template/package-lock.json` after `npm ci`, 29 December 2026:

| Package | Local version | Installed | Latest on npm |
| --- | --- | --- | --- |
| `html-typography-tags` | 5.3.2 | 5.0.0 | 5.3.0 |
| `nmtg-template-display` | 2.5.1 | 3.0.0 | 3.0.0 |
| `nmtg-template-layout-weekly` | 1.1.1 | 1.1.0 | 1.1.0 |
| `nmtg-template-mailerlite-inner` | 7.5.1 | 7.6.0 | 7.6.0 |
| `nmtg-template-mailerlite-outertemplate` | 7.1.1 | 7.0.0 | 7.0.0 |
| `nmtg-template-mailerlite-typography` | 7.0.1 | 7.0.0 | 7.0.0 |
| `markup-generator` | `^4.1.0` | 4.1.0 | 4.3.1 |

- Published `html-typography-tags@5.0.0` `src/index.js` ends with demo calls, including `link_1.default(config)`; `html-typography-tags@5.3.0` (from `npm pack`) does not have them
- Published `nmtg-template-display@3.0.0` `src/index.js` exports `headHTMLString`, `contentHTMLString`, `BodyHTMLString`, `footerHTMLString`, `MainHTMLTemplate` (no `WeeklyMenuHTMLString`)
- Published `nmtg-template-layout-weekly@1.1.0` `src/recipe/title.js` line 13: `strongComponent(string)`
- Published `nmtg-template-mailerlite-inner@7.6.0` `src/components/supportSection/supportComponent.js` line 33: `strongComponent(title)`

## Local checks (Node 24.24.0, npm 11.21.2, 29 December 2026)

- `cd template && npm ci`: exit 0; rewrote `template/yarn.lock`
- `npm run build`: "Successfully ran target build for 9 projects"
- `npm test`: exit 1; 7 spec files pass, 11 fail; failed projects `nmtg-typo`, `html-typography-tags`, `inner`, `outer`, `write`
- `npx nx run-many --target=lint --all`: exit 1; failed projects `outer`, `display`, `full-template-e2e`
- `require('nmtg-template-display')` and `require('./dist/packages/display/src/index.js')`: `TypeError: Cannot convert undefined or null to object` from the demo `linkComponent` call in `html-typography-tags@5.0.0`
- Scratch copy of `node_modules` (outside the repository): with `html-typography-tags` 5.3.0 the error moves to `strongComponent` in `nmtg-template-layout-weekly/src/recipe/title.js`; after patching that call it moves to `strongComponent` in `nmtg-template-mailerlite-inner/src/components/supportSection/supportComponent.js`; after patching that call too, both the published and local display modules load
- Rendered sizes after those patches: `headHTMLString` 128,838 bytes, `contentHTMLString` 43,282, `WeeklyMenuHTMLString` 33,623 (local build), `BodyHTMLString` 83,899, `footerHTMLString` 8,404, `MainHTMLTemplate` 84,010; `MainHTMLTemplate` contains `xxx` where head and footer go, no `<head>`, and 15 anchors with numbered attributes (`<a  0=" " 1="h" ...`)

## CI runs

- Node.js CI on `main` at `5e67718f` (2026-12-28 23:32 Kyiv time): https://github.com/LLazyEmail/nomoretogo_email_template/actions/runs/52389952220 (`build (22.x)`, `build (24.x)`, `build (26.x)` success)
- Other checks on `5e67718f`: ESLint, CodeQL (Analyze), TODO to Issue success (`gh run list --branch main`)

## Pull requests

Open on 29 December 2026: 28 (24 by Dependabot).

- #664 docs+ci: document as a generator test fixture, render in CI (open, mergeable, 9/9 checks green): https://github.com/LLazyEmail/nomoretogo_email_template/pull/664
- #640 fix(deps): bump postcss and semver in template lockfile (supersedes #628, #633) (open, mergeable, 8/8 checks green): https://github.com/LLazyEmail/nomoretogo_email_template/pull/640
- #666 docs: add next-cycle execution plan (open draft, green): https://github.com/LLazyEmail/nomoretogo_email_template/pull/666
- #667 docs: add AGENTS.md guide for AI agents (open draft, green): https://github.com/LLazyEmail/nomoretogo_email_template/pull/667
- Green Dependabot: #658, #651, #649, #646
- Stale Dependabot with failing builds: #665, #661, #660, #659, #657, #656, #655, #654, #653, #650, #648, #647
- `@nrwl/node` 15 to 19, `build (22.x)` failing: #662, #652, #645, #643
- From 2023: #626, #629 (no checks), #628, #633 (conflicting, superseded by #640)
- Merged: #637, #638, #639

## Issues

- #663 Treat as generate-template test fixture: document and render in CI: https://github.com/LLazyEmail/nomoretogo_email_template/issues/663
- #641 Leftover Jest tests: keep and fix, or delete?: https://github.com/LLazyEmail/nomoretogo_email_template/issues/641
- #634 move plain template outside into the root folder: https://github.com/LLazyEmail/nomoretogo_email_template/issues/634
- Roadmap: https://github.com/LLazyEmail/free-email-templates-to-try/issues/17

## Dependabot alerts

- 594 open: 29 critical, 280 high, 212 medium, 73 low (`gh api repos/LLazyEmail/nomoretogo_email_template/dependabot/alerts?state=open`)
- By manifest: `template/yarn.lock` 214, `template/package-lock.json` 197, `100 OLD MAIN/copy-from-past/package-lock.json` 53, `100 OLD MAIN/typography/package-lock.json` 44, `template/packages/tm/yarn.lock` 34, `100 OLD MAIN/2/yarn.lock` 29, and 5 each in `template/apps/full-template/yarn.lock`, `template/packages/tm/src/package.json`, `template/packages/write/package-lock.json`, `template/packages/write/yarn.lock`, plus 3 in `100 OLD MAIN/1/src/package.json`
