# Sources: trying-simple-tags article

All facts in [`trying-simple-tags.md`](./trying-simple-tags.md) come from these files, PRs, issues and runs. Measured on 29 December 2026 (Kyiv time) at `LLazyEmail/_trying_simple_tags` `main` = `7869de7` (`7869de77bed3b080a39ac3eb8acc18eea28ed20b`, 27 December 2026 13:18 Kyiv).

## Repository

- Repo: https://github.com/LLazyEmail/_trying_simple_tags (public, created 2022-06-15 01:26 Kyiv)
- History: 337 commits on `main` (`git rev-list --count HEAD`), 148 tracked files (`git ls-files | wc -l`)
- First commit `7a8c9a8` "Initial commit", 15 June 2022; its README is one line, `# _trying_simple_tags`
- `src/`: 43 TypeScript files
- Package: `@llazyemail/simple-tags` version `6.1.0` in `package.json`; runtime dependencies `@llazyemail/component-types` `0.1.1` and `stringify-attributes` `^5.0.0`; `engines.node` `>=24`; `.nvmrc` is `26`
- Tags: `1.0.0` (`7e0f29c`, package name `atherdon-newsletter-js-layouts-typography`, version `3.1.0`), `3.5.0`, `4.0.0`, `4.0.1`, `4.0.2`, `4.1.1`, `4.1.2`, `5.0.0`, `v5.0.0`
- Releases: https://github.com/LLazyEmail/_trying_simple_tags/releases (latest `v5.0.0`, 7 October 2026 02:33 Kyiv; release titles include "keeping the current state before AI breaks everything" for 1.0.0 and "4.0.0 - TS rewamp")
- GitHub Packages: `gh api /orgs/LLazyEmail/packages/npm/simple-tags/versions` returns only `5.0.0` (published 2026-10-06T23:34:05Z); package visibility public, `version_count` 1
- No `AGENTS.md` on `main`

## Files quoted or described

- README (contract vs implementation, hierarchy, Postmark connection, public surface, build output, "For agents"): https://github.com/LLazyEmail/_trying_simple_tags/blob/main/README.md
- Integration plan (options A/B/C, phases, §7 Postmark adoption, §8–§10 progress on 2026-11-28): https://github.com/LLazyEmail/_trying_simple_tags/blob/main/simple-tags-integration-plan.md
- Abstraction doc (two-layer architecture; lists eight base components, no `baseTitle`): https://github.com/LLazyEmail/_trying_simple_tags/blob/main/docs/ABSTRACTION.md
- Releasing: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/docs/RELEASING.md
- Changelog (6.0.0 and 6.1.0): https://github.com/LLazyEmail/_trying_simple_tags/blob/main/CHANGELOG.md
- Contributing: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/CONTRIBUTING.md
- Security policy (escaping boundary, quoted): https://github.com/LLazyEmail/_trying_simple_tags/blob/main/SECURITY.md
- Copilot instructions (still describes a plain-JavaScript `atherdon-newsletter-js-layouts-typography`): https://github.com/LLazyEmail/_trying_simple_tags/blob/main/.github/copilot-instructions.md
- Manifest: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/package.json
- Entry point: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/index.ts
- Default export and `satisfies TypographyComponents`: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components.ts
- Factory and `Layouts`: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/factory.ts
- Default layouts: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/layouts/default.ts
- Minimal layouts: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/layouts/minimal.ts
- Base components: https://github.com/LLazyEmail/_trying_simple_tags/tree/main/src/components/base
- Atoms: https://github.com/LLazyEmail/_trying_simple_tags/tree/main/src/components/atoms
- Image and linked image: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/image.ts and https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/imageLinked.ts
- Heading: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/heading.ts
- Hand-written components: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/button2.ts, https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/separator.ts, https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/subtitle.ts, https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/paragraphComponentUpdated.ts, https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/components/mainTitleImage.ts
- Escape helper: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/escape.ts
- Style constants and unused image helpers: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/helpers.ts
- Tag renderer: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/tags/render.ts
- Pipeline: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/pipeline.ts
- RenderError: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/errors.ts
- Types: https://github.com/LLazyEmail/_trying_simple_tags/tree/main/types
- Unwired registry and welcome template: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/registry.ts and https://github.com/LLazyEmail/_trying_simple_tags/blob/main/templates/welcomeEmail.ts
- `stringify-attributes` declaration: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/src/stringify-attributes.d.ts
- Build config: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/tsup.config.js
- TypeScript config (`strict: false`, excludes `*.te-st.js` and `*.tezt.js`): https://github.com/LLazyEmail/_trying_simple_tags/blob/main/tsconfig.json
- Vitest config: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/vitest.config.ts
- Registry config: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/.npmrc
- CI: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/.github/workflows/ci.yml
- Publish workflow: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/.github/workflows/npm-publish.yml
- Visual review workflow: https://github.com/LLazyEmail/_trying_simple_tags/blob/main/.github/workflows/visual-review.yml
- Auto-rebase caller (`LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml@v1`): https://github.com/LLazyEmail/_trying_simple_tags/blob/main/.github/workflows/auto-rebase-prs.yml
- Tests: 30 `tests/*.test.ts` files; snapshots in https://github.com/LLazyEmail/_trying_simple_tags/tree/main/tests/__snapshots__; 15 legacy `*.te-st.js`/`*.tezt.js` fixtures: https://github.com/LLazyEmail/_trying_simple_tags/tree/main/tests
- Contract package `@llazyemail/component-types` 0.1.1 (`COMPONENT_KEYS`, `TypographyComponents`, `ImageLinkedProps.href`): https://github.com/LLazyEmail/postmark-transactional-template-simple/tree/main/packages/component-types

## Commits cited

- `1a32f69` 2026-03-19, feat(components): add Level 1 atom components and atoms namespace: https://github.com/LLazyEmail/_trying_simple_tags/commit/1a32f69
- `02c2dac` 2026-09-14, chore: migrate build from Rollup to tsup (#64): https://github.com/LLazyEmail/_trying_simple_tags/pull/64
- `8f7b161` 2026-09-16, feat: add typed template contract, welcome email, and registry (not exported): https://github.com/LLazyEmail/_trying_simple_tags/commit/8f7b161
- `5b02954` 2026-09-22, base level of components created; `9e111c4` 2026-09-22, atoms converted
- `d293fd6` 2026-10-06, Export atoms and render matching components through them: https://github.com/LLazyEmail/_trying_simple_tags/commit/d293fd6
- `92c0432` 2026-10-06, Add typed tag, layout, renderer, and pipeline contracts: https://github.com/LLazyEmail/_trying_simple_tags/commit/92c0432
- `00324a8` 2026-10-06, Publish @llazyemail/simple-tags 5.0.0 from main (#109)

## Behaviour checks

- `npm ci` without `NODE_AUTH_TOKEN` failed locally with `E401 ... 401 Unauthorized - GET https://npm.pkg.github.com/@llazyemail%2fcomponent-types`. With a token it installed.
- `npm run verify` on `main` at `7869de7` (Node 24.24.0 locally): Prettier check passed, lint and typecheck passed, **Test Files 30 passed (30), Tests 249 passed (249)**, tsup wrote `index.cjs.js`, `index.es.js`, `index.iife.js`, `index.d.ts`, `index.d.cts` and source maps.
- Per-file test counts include `atoms.test.ts` 39, `helpers.test.ts` 32, `components.snapshot.test.ts` 14, `visual-review.test.ts` 1.
- Rendered against `dist/index.es.js`:
  - `headingComponent({ content: 'News' })` gives the `mc-toc-title` `<h3>` quoted in the article.
  - `imageComponent` output contains `width: 220px;height: 134px` and `data-file-id="1041068"`.
  - `imageLinkedComponent` without `href` writes `href="{href}"`; with `href: 'https://example.com/?a=1&b=2'` it writes `href="https://example.com/?a=1&amp;b=2"`.
  - `buttonComponent` writes `class="mlContentButton"`; `separatorComponent()` writes `<em>***</em>`; `subtitleComponent` writes `<strong id="dofc6f2">`.
  - Default export keys: the 15 components plus `atoms`.
  - `createComponents(minimalLayouts)`: paragraph `<p>Hello</p>`, italic `<em>Hello</em>`, strong `<b>Hello</b>`.
  - `createComponents(defaultLayouts).paragraph(...)` equals `typography.paragraphComponent(...)`.
  - Tag renderer: hero, two-column (default gap 16, 8px padding per side), header with `&` escaped to `&amp;`, `renderAll` concatenation, `RenderError: [footer] text is required`, `RenderError: [tag] unsupported tag {"kind":"banner"}`.
  - `new Pipeline([s => s.trim(), s => s.toUpperCase()]).run('  hi ')` returns `HI`.

## Pull requests

Open (18 in total; the ones below are those cited or summarized):

- #183 fix(ci): pass NODE_AUTH_TOKEN to npm ci in publish workflow (draft): https://github.com/LLazyEmail/_trying_simple_tags/pull/183
- #182 docs: add next-cycle execution plan (draft): https://github.com/LLazyEmail/_trying_simple_tags/pull/182
- #181 Feat/compose email helper (`composeEmail`, `ComposeSection`): https://github.com/LLazyEmail/_trying_simple_tags/pull/181
- #179, #173, #172, #171, #170, #168 Renovate dependency updates: https://github.com/LLazyEmail/_trying_simple_tags/pulls
- #177 docs: add architecture overview and pipeline/renderer edge-case tests (draft): https://github.com/LLazyEmail/_trying_simple_tags/pull/177
- #176 docs: add runnable examples and a smoke test (draft): https://github.com/LLazyEmail/_trying_simple_tags/pull/176
- #175 test: add edge-case tests for tag renderers and atom attributes (draft): https://github.com/LLazyEmail/_trying_simple_tags/pull/175
- #174 docs: add AGENTS.md guide for AI agents (draft): https://github.com/LLazyEmail/_trying_simple_tags/pull/174
- #158 Add a coverage script: https://github.com/LLazyEmail/_trying_simple_tags/pull/158
- #147 Check formatting for tests and docs too: https://github.com/LLazyEmail/_trying_simple_tags/pull/147
- #139 Rewrite the abstraction doc to match the seam: https://github.com/LLazyEmail/_trying_simple_tags/pull/139
- #136 Remove unused image helper builders: https://github.com/LLazyEmail/_trying_simple_tags/pull/136

Merged:

- #180 chore: migrate auto-rebase to LLazyEmail/pr-rebase (27 December 2026): https://github.com/LLazyEmail/_trying_simple_tags/pull/180
- #178 ci: add auto-rebase workflow for open PRs: https://github.com/LLazyEmail/_trying_simple_tags/pull/178
- #150 Export the default and minimal layouts: https://github.com/LLazyEmail/_trying_simple_tags/pull/150
- #135 Finish the layout seam for the template set: https://github.com/LLazyEmail/_trying_simple_tags/pull/135
- #134 Rewrite README for package shape and Postmark connection: https://github.com/LLazyEmail/_trying_simple_tags/pull/134
- #133 Release 6.0.0: real escaping and atom type names: https://github.com/LLazyEmail/_trying_simple_tags/pull/133
- #132 Connect simple-tags to @llazyemail/component-types: https://github.com/LLazyEmail/_trying_simple_tags/pull/132
- #64 Migrate build from Rollup to tsup: https://github.com/LLazyEmail/_trying_simple_tags/pull/64

## Issues

- #84 imageLinked issue (closed): https://github.com/LLazyEmail/_trying_simple_tags/issues/84
- #75 roll back all the tests that AI deleted as we need those - i was battletested tests (closed): https://github.com/LLazyEmail/_trying_simple_tags/issues/75

## Runs

- Latest CI on `main`, success: https://github.com/LLazyEmail/_trying_simple_tags/actions/runs/52100599765
- Latest publish run, failure at `npm ci` with E401, 27 December 2026: https://github.com/LLazyEmail/_trying_simple_tags/actions/runs/52100599713
- Publish runs on `main` from 28 November 2026 14:29 Kyiv (#132) onward: 28 failures and 7 cancellations, no successes. The three successes earlier on 28 November (for example https://github.com/LLazyEmail/_trying_simple_tags/actions/runs/46144246873) ran while `package.json` was still at 5.0.0.
