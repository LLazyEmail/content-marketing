# Sources: playing-with-lit article

All facts in [`playing-with-lit.md`](./playing-with-lit.md) come from these files, PRs, issues and runs. Measured on 29 December 2026 (Kyiv time) at _playing_with_lit `main` = `5dfc5a7` (8 December 2026). Commit dates are in Kyiv time.

## Repository

- Repo: https://github.com/LLazyEmail/_playing_with_lit (public, default branch `main`)
- First commits: 2026-03-21 (`6c4c3c4 Initial commit`, `3eff5ce Add Lit-based HTML email template renderer`), merged in PR #1 the same day
- Size of history: 657 commits on `main` (`git rev-list --count HEAD`); 150 pull requests (134 merged, 7 closed, 9 open) and 74 issues (41 open, 33 closed); one tag/release, `pipeline` (11 October 2026)
- Authors by commit count: Arthur Tkachenko 572, renovate[bot] 46, copilot-swe-agent[bot] 22, atherdon 11, petroved 6
- Tracked files: 422; 310 `.ts` files under `src/`; 86 non-test `*.section.ts` files; 70 `*.test.ts` files; 12 HTML files in `sandbox/`
- Installed versions (`npm ls --depth=0`): `lit` 3.3.3, `@lit-labs/ssr` 4.1.0, `@llazyemail/generate-template` 1.9.0 (range `^1.5.0`), `@llazyemail/template-runtime-display` 0.9.1, `html-minifier-terser` 7.2.0, `markup-generator` 4.1.0, `typescript` 7.0.2, `vitest` 5.1.0, `zod` 4.6.7, `@types/node` 24.19.2
- Local verification on Node 24.24.0: `npm ci` ok; `npm run lint` ok; `npm run build` ok; `npm test` 70 files / 184 tests passed; `npm run format:check` reports "Code style issues found in 258 files"
- Rendered all 15 manifest targets with `node dist/scripts/render.js --template <id>`: all succeeded, none contains `lit-part` or `lit-node` comments
- Output sizes (bytes / lines): hackernoon 86,818 / 1,000; mysterium 86,828 / 1,000; flat-file-7 86,601 / 1,000; claude 45,565 / 816; nomoretogo 39,503 / 608; lottie 25,419 / 558; shirt5 22,716 / 508; google 22,263 / 506; shirt4 18,233 / 463; mailchimp 17,297 / 448; shirt1 16,325 / 347; good-news 14,702 / 316; shirt2 13,508 / 364; shirt3 13,508 / 364 (byte-identical to shirt2); zurb 3,263 / 120. Legacy `npm run render` wrote `generated/rendered-email.html` (5,613 bytes), `generated/rendered-hackernoon.html`, `generated/rendered-nomoretogo.html`
- `--template nope`: exit 1, `Unknown render target "nope". Known: hackernoon, nomoretogo, mailchimp, zurb, google, shirt1, shirt2, shirt3, shirt4, shirt5, lottie, claude, good-news, mysterium, flat-file-7`
- `--template hackernoon --payload '{"title":"x"}'`: `Invalid Hacker Noon email data:` / `preheaderText: Invalid input: expected string, received undefined` / `year: Invalid input: expected number, received undefined`
- `--template zurb --input campaigns/zurb/announcement.data.json`: `Invalid Zurb email data` (missing `preheaderText`, `year`); the same file's `content` object renders successfully
- `--template shirt1 --payload '{"preheaderText":"hi"}'`: `Cannot read properties of undefined (reading 'text')`; `--payload '{}'`: `Invalid shirt1 payload`
- `<?>` occurrences: nomoretogo 1 (line 369, after the recipe grid), mailchimp 1, shirt5 1, claude 4, google 12
- Lit SSR probe (lit 3.3.3, @lit-labs/ssr 4.1.0): a template ending directly in an expression emits `<?>`; the same template with a trailing newline does not
- Minify with `EMAIL_MINIFY=1 node dist/scripts/render.js --template <id>`: ok for hackernoon (86,818 → 69,571 bytes), mysterium, flat-file-7, zurb (3,263 → 2,571), google, shirt1, shirt2, shirt3, shirt4, lottie, claude, good-news; `HTML minification failed` for nomoretogo, mailchimp, shirt5. Removing `<?>` from those three outputs lets `html-minifier-terser` minify them (29,318, 12,545 and 15,697 bytes)
- `npm run render:nomoretogo:minify` output is byte-identical to the unminified `nomoretogo` render
- `npm run verify:template -- --template zurb` passed
- good-news output ends with two `</body>` tags, as does `sandbox/good-news.html`; lottie output starts with `<!DOCTYPE html>` then `<!doctype html="">`, as does `sandbox/lottie.html`

## Files quoted or described

- README (goal quote, package boundaries, templates vs campaigns table, commands, output table, stale `dist/` and `render-email-template.yml` notes): https://github.com/LLazyEmail/_playing_with_lit/blob/main/README.md
- Agent guide (boundaries, template layout, `Unexpected final partIndex`, DOM shim order, `unfinished-google-template` reference, preflight): https://github.com/LLazyEmail/_playing_with_lit/blob/main/AGENTS.md
- Platform layers (tests, shared blocks, Zod, errors, minify, asset URLs): https://github.com/LLazyEmail/_playing_with_lit/blob/main/PLATFORM.md
- Design rules: https://github.com/LLazyEmail/_playing_with_lit/blob/main/CONTRIBUTING.md
- Roadmap (manifest, scaffold via markup-generator, validators): https://github.com/LLazyEmail/_playing_with_lit/blob/main/ROADMAP.md
- Architecture doc (lists removed `BuildPipeline`, local `file:///c:/Users/...` links): https://github.com/LLazyEmail/_playing_with_lit/blob/main/documentation.md
- Package scripts and dependencies: https://github.com/LLazyEmail/_playing_with_lit/blob/main/package.json
- Registry config for `@llazyemail` packages: https://github.com/LLazyEmail/_playing_with_lit/blob/main/.npmrc
- Render CLI: https://github.com/LLazyEmail/_playing_with_lit/blob/main/scripts/render.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/scripts/args.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/scripts/catalog.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/scripts/payloads.ts
- Template verification: https://github.com/LLazyEmail/_playing_with_lit/blob/main/scripts/verify-template.ts
- Preflight: https://github.com/LLazyEmail/_playing_with_lit/blob/main/scripts/check-ci.sh
- Samples: https://github.com/LLazyEmail/_playing_with_lit/tree/main/scripts/samples
- Manifest (15 entries) and registration: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/template-manifest.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/register-all.ts
- generate-template wrapper: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/generation/preferred-generator.ts
- Registry: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/rendering/template-registry.ts
- Lit adapter and runtime re-exports: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/email-renderer/render-email-document.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/email-renderer/index.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/email-renderer/README.md, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/rendering/render-email-document.ts
- Mailchimp shell: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/renderer.ts
- Legacy entry point: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/index.ts
- Minify: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/pipeline/minify-html.ts
- Validation: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/validation/parse.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/validation/schemas.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/validation/guarded-render.ts, https://github.com/LLazyEmail/_playing_with_lit/tree/main/src/validation
- Errors: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/errors/codes.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/errors/kinds.ts
- Asset hosts: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/config/assets.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/config/catalog.ts
- Campaign schemas and loaders: https://github.com/LLazyEmail/_playing_with_lit/tree/main/src/core/Campaign, https://github.com/LLazyEmail/_playing_with_lit/blob/main/campaigns/README.md, https://github.com/LLazyEmail/_playing_with_lit/tree/main/campaigns
- Core abstractions: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/core/Compiler/Compiler.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/core/TemplateEngine/TemplateEngine.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/core/ManifestGenerator/ManifestGenerator.ts
- Zurb composer, registration, renderer, validator: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/zurb/index.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/zurb/zurb.register.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/zurb/zurb.renderer.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/validation/zurb/zurb.validator.ts
- Hacker Noon composer, footer compose, renderer: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/hackernoon/index.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/hackernoon/sections/footer.compose.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/hackernoon/hackernoon.renderer.ts
- Shared footer block: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/shared/blocks/footer.ts
- No More To-Go recipe grid (ends with an expression): https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/nomoretogo/sections/recipe-grid.section.ts
- good-news renderer (double `</body>`) and local validator: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/good-news/goodNews.renderer.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/good-news/goodNews.register.ts
- lottie renderer and test (double doctype): https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/lottie/lottie.renderer.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/lottie/lottie.renderer.test.ts
- shirt1 local validator: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/shirt1/shirt1.register.ts
- Head builders: https://github.com/LLazyEmail/_playing_with_lit/tree/main/src/rendering/email-styles
- Snapshots: https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/template-snapshots.test.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/src/templates/__snapshots__/template-snapshots.test.ts.snap
- Coverage and README tests: https://github.com/LLazyEmail/_playing_with_lit/blob/main/test/rendering/manifest-coverage.test.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/test/documentation/readme-template-catalog.test.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/test/setup.ts, https://github.com/LLazyEmail/_playing_with_lit/blob/main/vitest.config.ts
- Reference and sandbox originals: https://github.com/LLazyEmail/_playing_with_lit/blob/main/reference/README.md, https://github.com/LLazyEmail/_playing_with_lit/blob/main/sandbox/README.md, https://github.com/LLazyEmail/_playing_with_lit/blob/main/sandbox/good-news.html, https://github.com/LLazyEmail/_playing_with_lit/blob/main/sandbox/lottie.html
- Zurb zone map: https://github.com/LLazyEmail/_playing_with_lit/blob/main/docs/zurb-zones.md
- Workflows: https://github.com/LLazyEmail/_playing_with_lit/blob/main/.github/workflows/ci.yml, https://github.com/LLazyEmail/_playing_with_lit/blob/main/.github/workflows/render-email-action.yml, https://github.com/LLazyEmail/_playing_with_lit/blob/main/.github/workflows/ai-code-review.yml
- Renovate config: https://github.com/LLazyEmail/_playing_with_lit/blob/main/renovate.json

## Commits

- `354e0e1` convert hackernoon.html (21 March 2026); `c52071b` split Hacker Noon into helpers (22 March); `1b4da5b` convert nomoretogo.html (22 March); `5c688d1` modularize nomoretogo (4 April)
- `0ecf152` Vitest; `97c2997` Zod schemas; `5ab6654` shared blocks; `bda4ba2` minification; `6f2e24e` asset URLs; `42a23c6` PLATFORM.md (all 13 September 2026)
- `8161fd6` google template folder; `b55ed16` zurb registration (22 September 2026)
- `426389e` shirt1, `bd64df3` lottie, `66b9624` claude, `44c8a5f` good-news template folders (2 October 2026)
- `c812001` preferred createGenerator wrapper; `1aabdea` remove runCampaign / run-pipeline; `3ddff64` single catalog-driven render entry (12 October 2026)
- `383aee9` keep @types/node on ^24 (4 November 2026)
- `83897aa` added `scripts/create-template.ts`; `4bc4dc1` removed it (7 December 2026)
- `7f6ca16` added `src/templates/template-manifest.ts` (7 December 2026); `97fa2e4` added `scripts/verify-template.ts`; `692581c` added manifest coverage test; `4bc4dc1` added README catalog test

## Pull requests

- #1 Lit-based renderer: https://github.com/LLazyEmail/_playing_with_lit/pull/1
- #2 convert Hacker Noon: https://github.com/LLazyEmail/_playing_with_lit/pull/2
- #5 split Hacker Noon into helpers: https://github.com/LLazyEmail/_playing_with_lit/pull/5
- #6 convert No More To-Go: https://github.com/LLazyEmail/_playing_with_lit/pull/6
- #10 modularize No More To-Go: https://github.com/LLazyEmail/_playing_with_lit/pull/10
- #181 email renderer through template-runtime-display (merged 10 October 2026): https://github.com/LLazyEmail/_playing_with_lit/pull/181
- #187 reduce duplication with generate-template (merged 12 October 2026): https://github.com/LLazyEmail/_playing_with_lit/pull/187
- Open: #223 execution plan (draft) https://github.com/LLazyEmail/_playing_with_lit/pull/223; #224 auto-rebase workflow (draft) https://github.com/LLazyEmail/_playing_with_lit/pull/224; #220 gallery-data publish (draft) https://github.com/LLazyEmail/_playing_with_lit/pull/220; #219 generate-template ^1.9.0 (draft) https://github.com/LLazyEmail/_playing_with_lit/pull/219; #199 good-news document shell (10 commits behind `main`) https://github.com/LLazyEmail/_playing_with_lit/pull/199; #216 https://github.com/LLazyEmail/_playing_with_lit/pull/216; #215 https://github.com/LLazyEmail/_playing_with_lit/pull/215; #222 https://github.com/LLazyEmail/_playing_with_lit/pull/222; #214 https://github.com/LLazyEmail/_playing_with_lit/pull/214
- Plan in #223: https://github.com/LLazyEmail/_playing_with_lit/blob/docs/next-cycle-execution-plan/docs/plans/next-cycle-execution-plan.md

## Issues

- #218 bump template-runtime-display and generate-template: https://github.com/LLazyEmail/_playing_with_lit/issues/218
- #217 publish rendered HTML and manifest.json for the gallery: https://github.com/LLazyEmail/_playing_with_lit/issues/217
- #182 did we start using generate-template: https://github.com/LLazyEmail/_playing_with_lit/issues/182
- #129 orphaned CampaignConfig schema: https://github.com/LLazyEmail/_playing_with_lit/issues/129
- Open issues list: https://github.com/LLazyEmail/_playing_with_lit/issues

## Runs

- CI on `main` at `5dfc5a7` (success, 8 December 2026): https://github.com/LLazyEmail/_playing_with_lit/actions/runs/48129770527
- Render email action on `main` at `5dfc5a7` (success, 8 December 2026): https://github.com/LLazyEmail/_playing_with_lit/actions/runs/48129770334
- Check runs on `5dfc5a7`: 18 (3 CI jobs + 15 render jobs; ai-review runs only on pull requests). Open PRs #223 and #224 each show 19 successful checks.
