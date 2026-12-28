---
title: "Lit Without a Browser: How _playing_with_lit Renders 15 HTML Email Targets in Node"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [lit, web-components, html-email, typescript, nodejs, opensource]
series: repo-series
repo: https://github.com/LLazyEmail/_playing_with_lit
---

# Lit Without a Browser: How _playing_with_lit Renders 15 HTML Email Targets in Node

*Part of a series on the repositories behind LLazyEmail. This one asks a simple question: can Lit, a library built for interactive web components in the browser, be a good template engine for HTML email, which runs in no browser at all and is rendered once, on a server, into a static file?*

---

## The hook: a component library that never reaches the client

Lit is designed around custom elements. You write a class, register a tag, and the browser renders a `TemplateResult` into the DOM, then keeps it up to date. Email clients do none of that. Gmail strips scripts, Outlook renders with Microsoft Word's engine, and the only thing that arrives in the inbox is a string of table markup.

[_playing_with_lit](https://github.com/LLazyEmail/_playing_with_lit) keeps the part of Lit that is useful for email, the `html` tagged template literal, and throws away the rest. The README states the goal directly: use `lit` and `@lit-labs/ssr` "to define an HTML email template as a set of composable tagged-template-literal functions and render it to a clean HTML string in Node.js – no browser required."

The repository started on 21 March 2026. The first real commit, `3eff5ce Add Lit-based HTML email template renderer`, added a generic newsletter template, and pull request [#1](https://github.com/LLazyEmail/_playing_with_lit/pull/1) merged it the same day. Since then `main` has collected 657 commits, 150 pull requests and 74 issues. What began as one newsletter is now a catalog of 15 render targets: 13 templates plus two Hacker Noon campaigns that reuse the Hacker Noon template with different data.

This article walks through how a Lit template becomes an email file, where the shared LLazyEmail packages fit in, what the 19 pull request checks verify, and which problems are still open.

## What it is, and why it exists

Most of the templates in this repository are ports of real emails. The originals are kept, unmodified, under `reference/` and `sandbox/`:

- `reference/` holds the Hacker Noon emails (`hackernoon/bridgecrew.html`, `hackernoon/flatfile.html`, `hackernoon/mysterium.html`), `nomoretogo.html`, `email-template-mailchimp.html` and `zurb.html`. Its README says these files "are **not** templates and they are not rendered by Lit."
- `sandbox/` holds 12 prototype HTML files, including `claude.html`, `lottie.html`, `good-news.html`, `google.html` and `shirt1.html` through `shirt5.html`. These were broken down into Lit sections later.

The history shows the order. Hacker Noon was converted on 21 March 2026 (`354e0e1`, PR [#2](https://github.com/LLazyEmail/_playing_with_lit/pull/2)), then split into helper render functions the next day (`c52071b`, PR #5). No More To-Go followed on 22 March (`1b4da5b`, PR #6) and was modularized into sections on 4 April (`5c688d1`, PR #10). In September the platform layers arrived: Vitest, Zod schemas, shared block contracts, optional minification and environment-aware asset URLs were all added on 13 September and documented in `PLATFORM.md` the same day. The Google template folder and the Zurb registration appeared on 22 September, and the shirt, Lottie, Claude and good-news template folders on 2 October.

Inside LLazyEmail, this repository is a consumer of three packages:

- [`@llazyemail/generate-template`](./generate-template.md) owns catalog lookup, payload handling and writing files. `src/generation/preferred-generator.ts` builds a catalog for its `createGenerator` from the local template registry.
- [`@llazyemail/template-runtime-display`](./template-runtime-display.md) owns the document shell and a part/slot runtime. Its parts must return strings, so Lit `TemplateResult`s are converted to strings first by a local adapter in `src/email-renderer/`.
- [`markup-generator`](./markup-generator.md) writes the legacy `npm run render` output through `writeGeneratedEmail`.

The boundaries are written down in `README.md` and `AGENTS.md`: do not grow a local build pipeline, and never pass a Lit object into a runtime part.

### Templates vs campaigns

The README draws a line that matters when counting. A **template** is a composer under `src/templates/`. A **campaign** is a data fixture plus a render target that reuses an existing template. Mysterium and flat-file-7 are Hacker Noon campaigns, "not extra templates. There is no `src/templates/mysterium/` folder on purpose."

There is one more template that the catalog does not list: the generic `newsletter`, which lives in `src/templates/newsletter/` and is rendered only by the legacy entry point `src/index.ts`.

## Architecture

```mermaid
flowchart LR
  subgraph CLI["scripts/"]
    ARGS["args.ts<br/>--template, --input,<br/>--output, --payload"]
    CAT["catalog.ts<br/>reads TEMPLATE_MANIFEST"]
    PAY["payloads.ts<br/>--payload JSON, --input *.json,<br/>campaign payload, registry sample"]
  end
  MAN["src/templates/template-manifest.ts<br/>15 targets, registers templates"]
  GEN["src/generation/preferred-generator.ts<br/>createGenerator from<br/>@llazyemail/generate-template"]
  REG["src/rendering/template-registry.ts<br/>renderer + validator + sampleData"]
  VAL["validator.parse(payload)<br/>Zod or local check"]
  COMP["src/templates/{name}/index.ts<br/>composes sections/*.section.ts<br/>into a Lit TemplateResult"]
  SSR["src/email-renderer/render-email-document.ts<br/>@lit-labs/ssr render + collectResultSync<br/>stripLitMarkers"]
  SHELL["Document shell<br/>template renderer string,<br/>or runtime document() for zurb"]
  MIN["src/pipeline/minify-html.ts<br/>finalizeHtml, off by default"]
  OUT["generated/{id}-email.html"]
  subgraph CI["GitHub Actions on a pull request: 19 checks"]
    C1["ci.yml<br/>Build & typecheck, Lint,<br/>Unit & snapshot tests"]
    C2["render-email-action.yml<br/>15 Render jobs via<br/>email-template-workflows@v3"]
    C3["ai-code-review.yml<br/>ai-review"]
  end
  ARGS --> CAT
  CAT --> MAN
  ARGS --> PAY
  CAT --> GEN
  PAY --> GEN
  GEN --> REG
  REG --> VAL
  VAL --> COMP
  COMP --> SSR
  SSR --> SHELL
  SHELL --> MIN
  MIN --> OUT
  C2 --> ARGS
  C1 --> COMP
```

The flow has two halves. The left half decides *what* to render: which target, and which data. The right half decides *how*: validate, compose Lit sections, render to a string, wrap in the original email's document shell, optionally minify, and write the file.

## How it works, step by step

### Step 1: pick a target

There is one CLI, `scripts/render.ts` (35 lines). Every `render:<name>` script in `package.json` calls it with a fixed `--template`. `scripts/args.ts` accepts `--template <id>` or a bare positional argument, plus `--input`, `--output` and `--payload`.

`scripts/catalog.ts` is now a thin wrapper over `src/templates/template-manifest.ts`, added on 7 December 2026 in `7f6ca16`. The manifest is the single inventory of renderable IDs. Each entry has an `id`, the registered `templateId`, the registration module, a `defaultOutput`, and for campaigns a `loadPayload` function:

| Target | Registered template | Default output |
| --- | --- | --- |
| `hackernoon` | `hackernoon` | `generated/hackernoon-email.html` |
| `nomoretogo` | `nomoretogo` | `generated/nomoretogo-email.html` |
| `mailchimp` | `mailchimp` | `generated/mailchimp-email.html` |
| `zurb` | `zurb` | `generated/zurb-email.html` |
| `google` | `google` | `generated/google-email.html` |
| `shirt1` … `shirt5` | same name | `generated/shirt<n>-email.html` |
| `lottie`, `claude`, `good-news` | same name | `generated/<id>-email.html` |
| `mysterium` | `hackernoon` | `generated/mysterium-email.html` |
| `flat-file-7` | `hackernoon` | `generated/flat-file-7-email.html` |

The manifest also imports each `<name>.register.ts` file. Importing the manifest registers every template, which is why `src/templates/register-all.ts` is now just a two-line re-export. An unknown ID fails with the list of known targets: `--template nope` exits 1 with `Unknown render target "nope". Known: hackernoon, nomoretogo, …`.

### Step 2: resolve the payload

`scripts/payloads.ts` implements a small strategy chain. The first source that can resolve wins:

1. `InlineJsonPayloadSource`: `--payload '{"title":"..."}'`.
2. `FilePayloadSource`: `--input path.json`. A non-JSON input is ignored, because the render workflow passes `input: scripts/render.ts` to the shared action.
3. `TargetPayloadSource`: the campaign payload declared on the manifest entry (`mysteriumData`, `flatFile7Data`).
4. `SamplePayloadSource`: the `sampleData` registered with the template, the default when nothing else is given.

One trap: `--input` expects the template's own data shape, not a campaign file. Passing `campaigns/zurb/announcement.data.json`, which wraps the payload in `title`, `theme` and `content`, fails with `Invalid Zurb email data`. Passing only the `content` object renders fine. The campaign JSON files under `campaigns/` are loaded and validated by `src/core/Campaign/` in tests, but the render CLI does not read them.

### Step 3: hand off to generate-template

`scripts/render.ts` calls `runViaGenerator` in `src/generation/preferred-generator.ts`. That helper calls `createGenerator` from `@llazyemail/generate-template` with a catalog built from the registry: for each registered name, a `render` function that validates the payload, renders it, and runs `finalizeHtml`. The generator writes the result to `out`, which is the `--output` path or the target's default output.

This path replaced a local `BuildPipeline` and `runCampaign`. The wrapper was added on 12 October 2026 (`c812001`, PR [#187](https://github.com/LLazyEmail/_playing_with_lit/pull/187)), and `runCampaign` was removed the same day (`1aabdea`). The per-template render scripts were then collapsed into the single CLI (`3ddff64`).

### Step 4: validate

Each registry entry carries a `validator`. Six templates have dedicated Zod validators under `src/validation/`: `hackernoon`, `nomoretogo`, `mailchimp`, `newsletter`, `zurb` and `google`. `parseEmailData()` turns Zod issues into an `EmailDataValidationError` with field paths, for example:

```text
Invalid Hacker Noon email data:
  - preheaderText: Invalid input: expected string, received undefined
  - year: Invalid input: expected number, received undefined
```

The templates added in October (`shirt1` to `shirt5`, `lottie`, `claude`, `good-news`) use small local validators declared inside their `<name>.register.ts`. They only check that the payload is an object with a `preheaderText` key. `shirt1 --payload '{"preheaderText":"hi"}'` passes that check and then crashes with `Cannot read properties of undefined (reading 'text')`, because `browserNotice` is missing. `ROADMAP.md` Phase 4 names this gap: "promote local validators to dedicated Zod validators".

Errors share one root type. `src/errors/` defines `AppError` with subclasses `ValidationError`, `CompositionError`, `RenderError`, `PipelineError` and `ConfigError`, each with a stable code such as `EMAIL_VALIDATION_FAILED` or `BLOCK_PRESENTER_MISSING`.

### Step 5: compose sections with Lit

Each template folder follows the rules in `CONTRIBUTING.md`:

- `index.ts` is a composer only. It imports section functions and calls them in order.
- `sections/<name>.section.ts` holds the markup, ideally under about 200 lines.
- `types.ts` holds the data contract, and `constants.ts` holds colors, URLs and spacing.
- `<name>.renderer.ts` builds the document shell, and `<name>.register.ts` registers the template.

Zurb is the example `AGENTS.md` tells you to copy. Its composer is short:

```ts
export function zurbEmailTemplate(data: ZurbEmailData): TemplateResult {
  return html`
    <center>
      <table class="container text-center" width="580" cellpadding="0" cellspacing="0">
        <tr>
          <td>
            ${renderMastheadSection(data)}
            ${renderTitleSection(data)}
            ${renderHeroSection(data)}
            ${renderCtaSection(data)}
            ${renderFeaturesSection(data)}
            ${renderFooterSection(data)}
          </td>
        </tr>
      </table>
    </center>
  `;
}
```

Sections return `TemplateResult`s too, and Lit nests them without converting anything to strings. Across the template folders there are 86 non-test section files. Hacker Noon also validates inside its composer with `parseEmailData`, so a bad payload fails before any markup is built.

Shared blocks live in `src/templates/shared/blocks/`. They are a props contract, not shared markup. `footer.ts` keeps a map of presenters by variant; each template registers its own footer presenter (for Hacker Noon, in `footer.compose.ts`) and the markup stays in that template's `footer.section.ts`. A missing presenter throws `CompositionError`. The reason is in `PLATFORM.md`: the templates "do **not** share the same table markup. Folding them into one shared `<table>` would change pixels."

### Step 6: render Lit on the server and strip its markers

Lit needs a DOM, so every entry point imports `@lit-labs/ssr/lib/install-global-dom-shim.js` before `lit`: `src/index.ts`, `scripts/render.ts`, `scripts/verify-template.ts`, and `test/setup.ts` for Vitest.

The adapter in `src/email-renderer/render-email-document.ts` does the conversion:

```ts
export function renderEmailBody(template: TemplateResult): string {
  const rawBodyContent = collectResultSync(render(template));
  return stripLitMarkers(rawBodyContent);
}
```

`stripLitMarkers` removes the hydration comments Lit SSR emits (`<!--lit-part …-->`, `<!--/lit-part-->`, `<!--lit-node …-->`), which email does not need. `src/rendering/` re-exports this module for compatibility, so existing imports keep working.

### Step 7: wrap the body in the original document shell

Lit SSR cannot interpolate expressions inside raw-text elements such as `<title>`. `AGENTS.md` warns that doing so throws `Unexpected final partIndex`. So the `<head>`, the doctype and the `<body>` tag are plain strings in each template's renderer, outside Lit.

The shells are deliberately different, because each one copies its source email:

- Hacker Noon keeps its XHTML namespaces, the `<!-- NAME: 1 COLUMN -->` comment and the MSO `OfficeDocumentSettings` block.
- No More To-Go starts with the HTML 3.2 doctype.
- Mailchimp still uses the older `src/renderer.ts`, with an XHTML 1.0 Transitional doctype.
- The October templates use head builders from `src/rendering/email-styles/` (`heads.ts` plus style modules named after the email platforms the originals came from).
- Only Zurb uses the shared `renderEmailDocument`, which calls `document()` and `head()` from `@llazyemail/template-runtime-display`.

Two shells reproduce quirks of their originals. `lottie` starts with two doctypes, `<!DOCTYPE html>` followed by `<!doctype html="">`, and its renderer test asserts exactly that. `good-news` ends with two `</body>` tags, as `sandbox/good-news.html` does.

### Step 8: finalize and write

`finalizeHtml` in `src/pipeline/minify-html.ts` minifies only when asked: `{ minify: true }`, `EMAIL_MINIFY=1`, or `NODE_ENV=production` unless `EMAIL_MINIFY=0`. Its options are email-safe: keep comments (so `<!--[if mso]>` survives), keep tag case, keep closing slashes, and do not minify JavaScript. A failure throws `PipelineError`. By default the output stays readable, and snapshot tests never minify.

## The stray `<?>` marker

Rendering all 15 targets locally produced no Lit hydration comments, but five outputs contain a literal `<?>`: `nomoretogo`, `mailchimp` and `shirt5` once each, `claude` four times, and `google` twelve times.

This comes from Lit itself. When an `html` template ends directly with an expression and nothing after it, lit-html appends `<?>` as an internal placeholder, and Lit SSR writes it into the output. A small probe shows it:

```text
html`<p>a</p>${x}`        ->  <p>a</p><b>X</b><?>
html`<p>a</p>${x}\n`      ->  <p>a</p><b>X</b>\n
```

`src/templates/nomoretogo/sections/recipe-grid.section.ts` ends exactly like that, with `${renderRecipeRow(r5, r6)}` followed by the closing backtick, and the `<?>` appears right after the recipe grid in the rendered email.

`stripLitMarkers` does not remove `<?>`, and the manifest coverage test only checks for `<!--lit-part` and `<!--lit-node`. The marker also breaks minification. With `EMAIL_MINIFY=1` set on the render command, 12 targets minify, and `nomoretogo`, `mailchimp` and `shirt5` fail with `HTML minification failed`. Removing the `<?>` strings from those three outputs makes all three minify successfully. `claude` and `google` contain the marker too but still minify, so the failure depends on where the marker sits.

There is a second minification problem. The eight `:minify` scripts in `package.json` are written as `EMAIL_MINIFY=1 npm run build && node dist/scripts/render.js …`. The variable applies only to the build step, so `npm run render:nomoretogo:minify` writes output byte-identical to the normal render.

## Testing and CI

`npm test` runs Vitest 5.1.0 in the Node environment. On `main` there are 70 test files and 184 tests, and all pass locally. They fall into a few groups:

- **Section tests** colocated with the markup, such as `src/templates/nomoretogo/sections/recipe-grid.section.test.ts`. Coverage is uneven: No More To-Go has 10 section test files, Zurb has one.
- **Full-HTML snapshots** in `src/templates/template-snapshots.test.ts`, for `hackernoon`, `nomoretogo` and `mailchimp`. They store a SHA-256 digest instead of the HTML, because the full Hacker Noon output is about 87 KB.
- **Manifest coverage** in `test/rendering/manifest-coverage.test.ts`: every target resolves its default payload, validates, renders non-empty HTML containing `<html`, and leaks no `lit-part` or `lit-node` comments.
- **Documentation** in `test/documentation/readme-template-catalog.test.ts`: every manifest target must appear in the README table.
- **Platform tests** for the campaign schemas, `AppError`, the logger, minification, asset URLs and parsing.

Three workflows run on GitHub Actions:

| Workflow | Jobs | Trigger |
| --- | --- | --- |
| `.github/workflows/ci.yml` | Build & typecheck, Lint, Unit & snapshot tests, on Node 26.13.0 | push to `main`, pull request, manual |
| `.github/workflows/render-email-action.yml` | 15 `Render <target>` jobs through `LLazyEmail/email-template-workflows@v3`, each uploading `action-rendered-<target>` with a 102 KB size limit | push to `main`, pull request, manual |
| `.github/workflows/ai-code-review.yml` | `ai-review`, skipped successfully when `XAI_API_KEY` is not configured | pull request opened or synchronized |

That is 19 checks on a pull request. On `main`, where AI review does not run, commit `5dfc5a7` has 18 successful check runs. `pr-comment` is `false` in the render matrix, because fifteen jobs would otherwise overwrite one comment.

Locally, `npm run preflight` runs `scripts/check-ci.sh`: `npm ci`, lint, build and test. `npm run verify:template -- --template <id>` is the narrower check: it validates the target, runs lint, runs that template's tests if present, and renders its default output. `npm run format:check` is not part of CI, and it currently reports Prettier differences in 258 files.

One dependency detail explains a past failure. `@types/node` is pinned to `^24.19.2` even though CI runs Node 26, because `@lit-labs/ssr` declares a peer range below 25 (`383aee9`, 4 November 2026).

## Real examples from the history

### From one render script per template to one CLI

By early October the repository had a render script for almost every template, some under `src/scripts/` and some under `scripts/`. On 12 October 2026 the duplicated scripts were removed one by one, the samples moved to `scripts/samples/`, and every `render:<name>` alias was pointed at `scripts/render.ts`. The aliases stayed for compatibility; the canonical command is `npm run render:target -- --template <id>`.

### Moving generation and the shell to shared packages

PR [#181](https://github.com/LLazyEmail/_playing_with_lit/pull/181) routed the email renderer through `template-runtime-display` on 10 October 2026. PR #187 added the `createGenerator` wrapper two days later. The local adapter stayed, because the templates still return Lit results and the runtime accepts only strings.

### A scaffold that was added and removed the same day

On 7 December 2026, commit `83897aa` ("updating with bad code") added `scripts/create-template.ts` and a `create:template` script. The next commit, `4bc4dc1`, removed both. `ROADMAP.md` Phase 2 now says template scaffolding belongs to `markup-generator`, and this repository should only provide a declarative scaffold specification.

### One manifest instead of parallel lists

Commit `7f6ca16` added `src/templates/template-manifest.ts` and shrank `scripts/catalog.ts` and `register-all.ts`. Later commits on 7 and 8 December added `scripts/verify-template.ts`, the manifest coverage test and the README catalog test.

## Design decisions and trade-offs

- **Lit for authoring, strings for everything else.** Lit gives nested, escaped templates and small section functions. The cost is an adapter, a DOM shim that must be imported first, and SSR quirks such as `<title>` and the `<?>` marker.
- **Faithful ports over clean markup.** Each template keeps its original doctype, MSO comments and even duplicated tags. That makes visual comparison with `reference/` and `sandbox/` easy, but it also means the shared document shell is used by only one template.
- **Readable output by default.** Minification is opt-in so diffs and debugging stay easy. The downside is that no workflow renders minified output, so the minifier failures went unnoticed.
- **Contracts instead of shared HTML.** Shared blocks keep each template's pixels intact, at the price of a presenter registry.
- **Digests instead of HTML snapshots.** SHA-256 snapshots keep reviews small, but a failing digest does not show what changed.

## How to use it or contribute

```bash
npm install
npm test
npm run render:target -- --template zurb
npm run verify:template -- --template hackernoon
npm run preflight
```

Installing `@llazyemail/*` packages needs the GitHub Packages registry configured in `.npmrc`, which reads `GITHUB_TOKEN`.

To add a template, `AGENTS.md` says to copy `src/templates/zurb/`, `src/validation/zurb/zurb.validator.ts` and a sample under `scripts/samples/`, register it, and add one entry to `src/templates/template-manifest.ts`. Keep one template or one concern per pull request, and never hand-edit `package-lock.json`.

## Lessons learned

- A browser library can be a good server-side template engine, but only the templating half. Everything about hydration, custom elements and updates is overhead for email.
- When a library emits internal markers, strip all of them, and test for all of them. Checking for `lit-part` comments was not enough.
- An environment variable placed before `npm run build &&` does not reach the command after `&&`. Script bugs like this hide when nothing in CI runs the script.
- A single manifest pays off quickly: the CLI catalog, registration, coverage tests and the README check all read the same list.

## What's next

Nine pull requests are open in the repository:

- [#223](https://github.com/LLazyEmail/_playing_with_lit/pull/223) (draft) adds `docs/plans/next-cycle-execution-plan.md`: a snapshot of the repository, an audit of the open pull requests, a recommended merge order, next-cycle milestones, and five decisions.
- [#224](https://github.com/LLazyEmail/_playing_with_lit/pull/224) (draft) adds `.github/workflows/auto-rebase-prs.yml`, which calls the shared auto-rebase workflow from `LLazyEmail/pr-rebase`, pinned to `d21107a8` (v1.0.0), without force-pushing.
- [#220](https://github.com/LLazyEmail/_playing_with_lit/pull/220) (draft) adds `scripts/render-gallery.ts` and a workflow that publishes the rendered emails and a `manifest.json` to a `gallery-data` branch. It closes #217.
- [#219](https://github.com/LLazyEmail/_playing_with_lit/pull/219) (draft, "Merge after #199") raises the `generate-template` range from `^1.5.0` to `^1.9.0` and documents package versions.
- [#199](https://github.com/LLazyEmail/_playing_with_lit/pull/199) moves the good-news renderer to the `template-runtime-display` document shell and bumps that package. It is 10 commits behind `main`.
- Renovate pull requests: [#216](https://github.com/LLazyEmail/_playing_with_lit/pull/216) (Node 26.13.0 to 26.15.1 in CI), [#215](https://github.com/LLazyEmail/_playing_with_lit/pull/215) (non-major npm updates), [#222](https://github.com/LLazyEmail/_playing_with_lit/pull/222) (`html-minifier-terser` 7 to 8), and [#214](https://github.com/LLazyEmail/_playing_with_lit/pull/214) (`@types/node` 24 to 26), which fails `npm ci` because it changes only `package.json`.

Some documentation on `main` is stale. The README says `npm run render` writes `dist/rendered-email.html`, but it writes `generated/rendered-email.html`. Its CI note names `.github/workflows/render-email-template.yml`, which is not on `main`. `reference/README.md` points samples to `src/scripts/hackernoon/`, and `AGENTS.md` mentions `unfinished-google-template/readme.md`, which is not tracked. `documentation.md` lists a removed `BuildPipeline` and links docs with local `file:///c:/Users/...` paths.

If you are weighing Lit for email, the useful lesson is not "use Lit" or "avoid Lit". It is that the template syntax is the easy part. The work is in the boundary: turning a component result into a plain string, keeping each email's fragile document shell intact, and testing the output for every marker the library can leave behind.
