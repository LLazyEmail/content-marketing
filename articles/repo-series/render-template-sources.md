# Sources: render-template article

All facts in [`render-template.md`](./render-template.md) come from these files, PRs and runs. First written on 16 November 2026 (Kyiv time) at `main` = `183deda`. Refreshed on 29 December 2026 (Kyiv time) at `main` = `5faa044`.

## Repository

- Repo: https://github.com/LLazyEmail/render-template
- First commit: 2026-10-03 (`7bebfb0 Initial commit`); 128 commits on `main` at `5faa044` (`git rev-list --count HEAD`)
- Size: 456 lines across 12 files in `src/` (`cat src/*.ts src/*/*.ts | wc -l`)
- Releases: https://github.com/LLazyEmail/render-template/releases (0.1.0 2026-10-04, 0.2.0 and 0.3.0 2026-10-08). Latest is still 0.3.0; `package.json` version is `0.3.0`.

## Files quoted or described

- Public surface: https://github.com/LLazyEmail/render-template/blob/main/src/index.ts
- Types: https://github.com/LLazyEmail/render-template/blob/main/src/types.ts
- Render loop, collect/throw, compose: https://github.com/LLazyEmail/render-template/blob/main/src/api/render.ts
- Batch: https://github.com/LLazyEmail/render-template/blob/main/src/api/renderMany.ts
- Errors: https://github.com/LLazyEmail/render-template/blob/main/src/errors.ts
- String contract: https://github.com/LLazyEmail/render-template/blob/main/src/helpers/html.ts
- Slots: https://github.com/LLazyEmail/render-template/blob/main/src/helpers/slot.ts
- Freeze: https://github.com/LLazyEmail/render-template/blob/main/src/helpers/defineTemplate.ts and https://github.com/LLazyEmail/render-template/blob/main/src/helpers/trace.ts
- Validation: https://github.com/LLazyEmail/render-template/blob/main/src/helpers/validation.ts
- Agent rules: https://github.com/LLazyEmail/render-template/blob/main/AGENTS.md
- TS config: https://github.com/LLazyEmail/render-template/blob/main/tsconfig.json; coverage thresholds: https://github.com/LLazyEmail/render-template/blob/main/vitest.config.ts
- `__proto__` part-id fix: https://github.com/LLazyEmail/render-template/blob/main/src/api/render.ts (map created with `Object.create(null)`); tests in https://github.com/LLazyEmail/render-template/blob/main/test/render-edge-cases.test.ts (`part ids that collide with Object.prototype keys`); explanation in https://github.com/LLazyEmail/render-template/blob/main/docs/architecture.md ("The `rendered` map")
- Architecture guide: https://github.com/LLazyEmail/render-template/blob/main/docs/architecture.md
- Slots and diagnostics guide: https://github.com/LLazyEmail/render-template/blob/main/docs/slots-and-diagnostics.md
- Runnable examples: https://github.com/LLazyEmail/render-template/tree/main/examples and https://github.com/LLazyEmail/render-template/blob/main/test/examples.test.ts
- Changesets: https://github.com/LLazyEmail/render-template/tree/main/.changeset (`README.md`, `config.json`, empty `tender-friends-guess.md`); https://github.com/LLazyEmail/render-template/blob/main/.github/workflows/changesets.yml; https://github.com/LLazyEmail/render-template/blob/main/.github/workflows/add-changeset.yml; release flow in https://github.com/LLazyEmail/render-template/blob/main/AGENTS.md and the README "Releasing" section
- CI: https://github.com/LLazyEmail/render-template/blob/main/.github/workflows/build.yml; publish: https://github.com/LLazyEmail/render-template/blob/main/.github/workflows/publish.yml; sandbox: https://github.com/LLazyEmail/render-template/blob/main/.github/workflows/sandbox.yml and https://github.com/LLazyEmail/render-template/blob/main/sandbox/example.mjs

## Pull requests

- #18 render + renderMany moved into `src/api` (0.3.0)
- #42 ci: enforce coverage thresholds (merged 2026-11-16): https://github.com/LLazyEmail/render-template/pull/42
- #43 docs(readme): API reference for slots, defineTemplate, trace rows (merged 2026-11-16): https://github.com/LLazyEmail/render-template/pull/43
- #44 docs(readme): add CI / GitHub Actions section (merged 2026-11-17): https://github.com/LLazyEmail/render-template/pull/44
- #52 test: direct unit tests for exported helpers and README helper examples (merged 2026-12-21): https://github.com/LLazyEmail/render-template/pull/52
- #53 docs: add runnable examples and a smoke test (merged 2026-12-21): https://github.com/LLazyEmail/render-template/pull/53
- #54 docs: architecture guide and render edge-case tests (fixes `__proto__` part id) (merged 2026-12-21, commit `8ebd5a4`): https://github.com/LLazyEmail/render-template/pull/54
- #55 docs: slots and diagnostics guide with tests (merged 2026-12-21): https://github.com/LLazyEmail/render-template/pull/55
- #57 chore(deps): update email-template-workflows to v3.1.1 (merged 2026-12-28): https://github.com/LLazyEmail/render-template/pull/57
- #58 chore: add Changesets for versioning and publishing (merged 2026-12-28, `main` = `5faa044`): https://github.com/LLazyEmail/render-template/pull/58

## Open pull requests (next cycle, not merged)

- #60 chore: add patch changeset for 0.3.1 (draft; adds `.changeset/fix-proto-part-id.md`): https://github.com/LLazyEmail/render-template/pull/60
- #61 ci: add shared auto-rebase workflow (draft; `LLazyEmail/pr-rebase` v1.0.0): https://github.com/LLazyEmail/render-template/pull/61
- #59 docs: add next-cycle execution plan (draft): https://github.com/LLazyEmail/render-template/pull/59
- #27 ci: add xAI code review workflow (draft): https://github.com/LLazyEmail/render-template/pull/27

## Ecosystem

- template-runtime-display (depends on `"@llazyemail/render-template": "^0.3.0"` from GitHub Packages; previously `github:LLazyEmail/render-template#0.3.0`; `defineEmailTemplate`, `renderEmail`, `explain`): https://github.com/LLazyEmail/template-runtime-display
- generate-template (catalogs, `createGenerator`, `run` / `writeAll`): https://github.com/LLazyEmail/generate-template
- email-template-workflows (sandbox artifact + PR comment): https://github.com/LLazyEmail/email-template-workflows
- Ownership table: https://github.com/LLazyEmail/.github/blob/main/profile/README.md

## Behaviour checks

The outputs for the welcome, card/slot and broken-template examples were produced by running them against `dist/` built from `main`. Re-run on 29 December 2026 against `5faa044`: all outputs unchanged.

Measured on `5faa044` (29 December 2026):

- `npm run test:coverage`: 9 test files, 163 tests passed; statements 100% (101/101), branches 100% (53/53), functions 100% (26/26), lines 100% (90/90).
- `npm run sandbox`: wrote `sandbox/generated/welcome.html` and `sandbox/generated/invoice.html`; "collect mode recorded the broken part".
- `node examples/01-basic-render.mjs` … `04-dynamic-slots.mjs`: all four exited cleanly.
- `__proto__` check: a template with parts `__proto__` (`<b>proto</b>`) and `a` (`A`), composed by concatenation. Built from `183deda`: HTML `[object Object]A`, `rendered['__proto__']` an object, not an own key, prototype `Object.prototype`; the trace row for `__proto__` was `ok` with html `<b>proto</b>`. Built from `5faa044`: HTML `<b>proto</b>A`, `__proto__` an own string key, prototype not `Object.prototype`.
- Changesets: the "Version packages" run after #58 merged (2026-12-28) logged `All changesets are empty. Not creating PR`.
