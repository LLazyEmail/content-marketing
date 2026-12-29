# Sources: markdown-to-email article

All facts in [`markdown-to-email.md`](./markdown-to-email.md) come from these files, PRs, issues, runs and registry data. Measured on 29 December 2026 (Kyiv time) at `main` = [`77e48fe80c4958ef9eab331e3cc8303192f659da`](https://github.com/LLazyEmail/markdown-to-email/commit/77e48fe80c4958ef9eab331e3cc8303192f659da) (last merge 2023-03-13, #1537). The previous version of the article was measured on 16 November 2026 at the same commit.

## Repository and registry

- Repo: https://github.com/LLazyEmail/markdown-to-email (public, not archived, 8 stars, 12 forks)
- First commit: [`438cf275d0107302abfb30c8a2ac472966f9eba4`](https://github.com/LLazyEmail/markdown-to-email/commit/438cf275d0107302abfb30c8a2ac472966f9eba4), 2020-10-07
- 2,133 commits on `main`; by year 402 (2020), 1,211 (2021), 466 (2022), 54 (2023)
- Tests moved out of `src/tests`: [`c8d51a51`](https://github.com/LLazyEmail/markdown-to-email/commit/c8d51a51), 2021-10-12
- 238 tracked files; 94 under `src/` (3,588 lines); 80 under `tests/`; 38 `*.test.js` files, 52 active test declarations, 34 active `expect(1).toBe(1)` assertions
- 844 pull requests (4 open, 587 merged), 735 issues (168 open)
- 177 merged non-Renovate PRs; top authors coder-do 93, vadim9999 29, atherdon 20, master-bogdan 15
- npm: `@lazyemail/markdown-to-email` 3.0.2 published 2023-02-14, still `latest`: https://www.npmjs.com/package/@lazyemail/markdown-to-email
- Installed dependency versions read from `node_modules/<package>/package.json`: `markup-generator` 2.7.0, `nmtg-template-mailerlite-typography` 3.10.0. Timestamped output filenames: `node_modules/markup-generator/src/write.js`.

## Files quoted or described

- [README.md](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/README.md): Description, syntax, work principles, history, VS Code debugging
- [description.md](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/description.md): Original newsletter business context
- [package.json](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/package.json): Version 3.0.2, 18 scripts, 10 dependencies, 24 devDependencies, ISC declaration
- [LICENSE](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/LICENSE): GPL-3.0 license text
- [CHANGELOG.md](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/CHANGELOG.md): Empty file
- [.gitignore](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/.gitignore): Excluded root lockfiles
- [.husky/pre-commit](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/.husky/pre-commit): Pre-commit lint-staged hook
- [.vscode/launch.json](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/.vscode/launch.json): VS Code debugging configurations
- [.eslintrc.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/.eslintrc.js): Airbnb base, Babel parser, ESLint plugins
- [babel.config.json](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/babel.config.json): Ignored test directories
- [jest.config.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/jest.config.js): Jest discovery under src/tests
- [checkFolders.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/checkFolders.js): Pre-test folder creation
- [src/helper/index.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/helper/index.js): Extensionless import of ../domain/write
- [rollup.config.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/rollup.config.js): Development and production entry points, dist/index.js output
- [start.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/start.js): CLI modes and default mode
- [src/index.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/index.js): Four exported generators
- [src/constants/customTags.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/constants/customTags.js): Sponsorship, custom linked image, preview and separator patterns
- [src/constants/regexp/tags.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/constants/regexp/tags.js): General regular expressions and line endings
- [src/constants/regexp/list.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/constants/regexp/list.js): List regular expressions
- [src/constants/](https://github.com/LLazyEmail/markdown-to-email/tree/77e48fe80c4958ef9eab331e3cc8303192f659da/src/constants): Regular expressions and repeated platform checks
- [src/domain/parse.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/parse.js): parse()
- [src/domain/state/index.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/state/index.js): Parser state
- [src/domain/objectBuilder.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/objectBuilder.js): Configuration entry builder
- [src/domain/replace-markdown/html/replace-md.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/replace-markdown/html/replace-md.js): HTML replacement
- [src/domain/replace-markdown/react/replace-md.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/replace-markdown/react/replace-md.js): React replacement
- [src/domain/replace-wrapper3.0/commonReplace.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/replace-wrapper3.0/commonReplace.js): Calls layout components
- [src/templates/HackernoonTemplate/html/components/configurationMap.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/HackernoonTemplate/html/components/configurationMap.js): HackerNoon HTML configuration
- [src/templates/HackernoonTemplate/html/components/Replace.class.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/HackernoonTemplate/html/components/Replace.class.js): Replacement order and PARSE condition
- [src/templates/HackernoonTemplate/html/generateHtmlFullTemplate.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/HackernoonTemplate/html/generateHtmlFullTemplate.js): HTML generator
- [src/templates/HackernoonTemplate/front/generateFront.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/HackernoonTemplate/front/generateFront.js): Front-matter generator
- [src/templates/HackernoonTemplate/react/generateReactFullTemplate.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/HackernoonTemplate/react/generateReactFullTemplate.js): React generator
- [src/templates/HackernoonTemplate/react/components/Replacer.class.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/HackernoonTemplate/react/components/Replacer.class.js): Active React passes
- [src/templates/HackernoonTemplate/react/generateReactFullTemplate/components/reactFullTemplate.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/HackernoonTemplate/react/generateReactFullTemplate/components/reactFullTemplate.js): React component output
- [src/templates/RecipesTemplate/html/generateHtmlFullTemplate.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/RecipesTemplate/html/generateHtmlFullTemplate.js): Recipes generator
- [src/templates/RecipesTemplate/html/components/configurationMap.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/templates/RecipesTemplate/html/components/configurationMap.js): Recipes use of subheading
- [src/callbacks/html/methods/advanced/sponsor.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/callbacks/html/methods/advanced/sponsor.js): Sponsorship replacement in place and flags
- [src/callbacks/html/methods/advanced/image.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/callbacks/html/methods/advanced/image.js): Standard images and image counter
- [src/callbacks/html/methods/advanced/memes.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/callbacks/html/methods/advanced/memes.js): Custom linked images
- [src/callbacks/html/methods/advanced/preview.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/callbacks/html/methods/advanced/preview.js): Preview text and disabled flag
- [src/domain/helper-methods/index.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/helper-methods/index.js): Placeholder warnings and HTML check
- [src/domain/helper-methods/cli.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/helper-methods/cli.js): Message printing and error checks
- [src/domain/write/index.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/write/index.js): File helpers and disabled email-length warning
- [src/domain/content-source/index.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/content-source/index.js): Input files
- [src/domain/deliver/deliver.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/src/domain/deliver/deliver.js): Output delivery
- [package/newsletter-constants/package.json](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/package/newsletter-constants/package.json): Nested package and markdown-regex dependency
- [source/source.md](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/source/source.md): Sample HackerNoon newsletter with both image syntaxes and two sponsor tags
- [source/front-matter/03-hackernoon-source.md](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/source/front-matter/03-hackernoon-source.md): Sample front matter
- [source/recipes/source-nmtg.md](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/source/recipes/source-nmtg.md): Sample weekly menu
- [tests/](https://github.com/LLazyEmail/markdown-to-email/tree/77e48fe80c4958ef9eab331e3cc8303192f659da/tests): 38 test files and fixtures
- [tests/typography/br/content.md](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/tests/typography/br/content.md): Line-break fixture with real ad copy
- [tests/typography/br/index.test.js](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/tests/typography/br/index.test.js): Trivial assertion and legacy imports
- [.github/workflows/codeql-analysis.yml](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/.github/workflows/codeql-analysis.yml): CodeQL workflow
- [.github/workflows/eslint.yml](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/.github/workflows/eslint.yml): ESLint workflow with continue-on-error
- [.github/workflows/todo.yml](https://github.com/LLazyEmail/markdown-to-email/blob/77e48fe80c4958ef9eab331e3cc8303192f659da/.github/workflows/todo.yml): TODO to Issue workflow

## Related repositories

- markdown-regex README "Used by": https://github.com/LLazyEmail/markdown-regex/blob/main/README.md
- markup-generator legacy notes (checkWarnings/checkErrors messages, HackerNoon and recipes samples): https://github.com/LLazyEmail/markup-generator/blob/main/docs/legacy-notes.md and https://github.com/LLazyEmail/markup-generator/blob/main/docs/future-ideas.md
- pixel-email-cli, linked from the README: https://github.com/LLazyEmail/pixel-email-cli

## Pull requests and issues

- #199 first changes in tests: https://github.com/LLazyEmail/markdown-to-email/pull/199
- #218 third batch of unnecessary frontend files: https://github.com/LLazyEmail/markdown-to-email/pull/218
- #424 http replaced with https: https://github.com/LLazyEmail/markdown-to-email/pull/424
- #513 react tests finally fixed: https://github.com/LLazyEmail/markdown-to-email/pull/513
- #530 no adv parse script: https://github.com/LLazyEmail/markdown-to-email/pull/530
- #1537 preparation for front matter integration (body in Russian, translated): https://github.com/LLazyEmail/markdown-to-email/pull/1537
- Open issues #1535, #1541, #1542, #1586, #1587: https://github.com/LLazyEmail/markdown-to-email/issues/1535, https://github.com/LLazyEmail/markdown-to-email/issues/1541, https://github.com/LLazyEmail/markdown-to-email/issues/1542, https://github.com/LLazyEmail/markdown-to-email/issues/1586, https://github.com/LLazyEmail/markdown-to-email/issues/1587
- Open pull requests #1582, #1583, #1584, #1585: https://github.com/LLazyEmail/markdown-to-email/pull/1582, https://github.com/LLazyEmail/markdown-to-email/pull/1583, https://github.com/LLazyEmail/markdown-to-email/pull/1584, https://github.com/LLazyEmail/markdown-to-email/pull/1585

## Commands run

In the markdown-to-email checkout, on Linux with Node.js 24.24.0 and npm 11.21.2:

| Command | Result |
|---|---|
| `git rev-parse HEAD`, `git status -sb`, `git rev-list --count HEAD`, `git log --format=%as`, `git ls-files` | Confirmed branch, commit, history and file inventory |
| `node --version`, `npm --version` | Recorded the local runtime |
| `npm install --ignore-scripts --no-audit --no-fund` | Installed 788 packages |
| `npm run build` | Exit 0; warning that `subheading` is not exported by `nmtg-template-mailerlite-typography` |
| `node probe-mte.cjs` | Temporary script calling all four exports with sample data; HTML, React and front matter returned output, recipes threw `TypeError: component is not a function`. HTML output lengths: 116,032 characters with `PARSE=full`, 105,998 with `PARSE` unset or `noAdv` |
| `timeout 12 npm run dev:parseFull` | Wrote `generated/hackernoon-full-template-<timestamp>.html`; stopped by the timeout while watching (exit 124) |
| `npm run prod:parseFull` | Exit 1; `Cannot find module` for `dist/bundle` |
| `npm test`, `npm run test:react` | Exit 1; `ERR_UNSUPPORTED_DIR_IMPORT` in `checkFolders` |
| `npx jest src/tests --runInBand` | No tests found |
| `npx jest ./tests --testMatch '<rootDir>/tests/**/*.test.js' --runInBand --json --outputFile=/tmp/mte-jest.json` | 38 failed suites, 0 tests run; Babel ignores `tests` |
| `npm run lint` | Exit 2; ESLint startup `SyntaxError` loading `async-function/require.mjs` |
| `git grep` for `pr-rebase` and `documentation-actions` | No matches |

GitHub and npm queries:

- `gh api graphql`: repository visibility, archived state, stars, forks, pull request and issue counts.
- `gh pr list -R LLazyEmail/markdown-to-email --state open` and `--state merged --json number,author`; `gh pr view` for the pull requests above.
- `gh issue list -R LLazyEmail/markdown-to-email --state open`; `gh issue view` for the issues above.
- `gh workflow list -R LLazyEmail/markdown-to-email --all`; `gh run list -R LLazyEmail/markdown-to-email --limit 20`; `gh run view 51374499766 -R LLazyEmail/markdown-to-email --log`.
- `gh api` reads of the related repository files and their visibility.
- `npm view @lazyemail/markdown-to-email dist-tags`, `npm view @lazyemail/markdown-to-email time --json`.

In `LLazyEmail/content-marketing`:

- `node --test scripts/test/*.test.mjs`
- `node scripts/check-markdown-links.mjs --strict --check-anchors`

## Previous behaviour checks

- 16 November 2026: the PARSE condition line, run through ESLint 9 with `no-unsafe-negation` and `no-constant-binary-expression`: no report. Through `tsc` (TypeScript 5): error TS2367. Not rerun on 29 December 2026; the same condition remains on `main`.

## Runs

- Weekly CodeQL on main, 2026-12-23: https://github.com/LLazyEmail/markdown-to-email/actions/runs/51421260951 (success)
- Weekly ESLint on main, 2026-12-23: https://github.com/LLazyEmail/markdown-to-email/actions/runs/51374499766 (overall success; the ESLint command itself exited with code 1 and the step continued)
- Previous snapshot, weekly CodeQL on main, 2026-11-11: https://github.com/LLazyEmail/markdown-to-email/actions/runs/43095006386
- Previous snapshot, weekly ESLint on main, 2026-11-11: https://github.com/LLazyEmail/markdown-to-email/actions/runs/43058029484
