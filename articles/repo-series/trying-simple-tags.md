---
title: "Simple Tags, Real Markup: How _trying_simple_tags Turns Component Props Into HTML Email"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [typescript, email, html, npm, github-packages]
series: repo-series
repo: https://github.com/LLazyEmail/_trying_simple_tags
---

# Simple Tags, Real Markup: How _trying_simple_tags Turns Component Props Into HTML Email

*Part of a series on the repositories behind LLazyEmail. The [render-template](./render-template.md), [template-runtime-display](./template-runtime-display.md) and [generate-template](./generate-template.md) articles covered the pipeline that assembles and writes emails. This one goes one level down, to the small functions that produce the paragraphs, links, images and lists those emails are made of.*

---

## The hook: a repository whose name still says "trying"

The first commit in [LLazyEmail/_trying_simple_tags](https://github.com/LLazyEmail/_trying_simple_tags) is from 15 June 2022. It added a `.gitignore`, a license and a README with one line: `# _trying_simple_tags`. The leading underscore and the word "trying" make it look like a scratch folder. Four years later it is a typed TypeScript package, `@llazyemail/simple-tags`, at version 6.1.0, with 337 commits on `main` and 249 tests.

The README now describes it in one sentence: "Runtime library that turns email component props into HTML strings." And it draws a clear line around the job: "It does not render a document, talk to Postmark, or know about templates. A caller passes props; a function returns markup."

That narrow job is the point. Every component is a pure function:

```ts
(props) => htmlString;
```

No DOM, no network, no shared state. You call `paragraphComponent({ content: 'Hello' })` and get back a string of HTML with the inline styles an email client expects. This article walks through how those functions are built, how the package separates *what* a component is from *how* it looks, and why version 6.1.0 is in `package.json` but not yet on GitHub Packages.

---

## What it is, and why it exists

HTML email is still written with inline styles and old-fashioned markup, because clients such as Outlook strip or ignore much of what a browser accepts. The components in this repository carry that history in their output. A heading comes out as:

```html
<h3  class="mc-toc-title" dir="ltr" style="text-align: center;display: block;margin: 0;padding: 0;color: #111111;font-family: 'Merriweather Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;font-size: 18px;font-style: normal;font-weight: bold;line-height: 125%;letter-spacing: normal;" >
    <span style="font-family:trebuchet ms,lucida grande,lucida sans unicode,lucida sans,tahoma,sans-serif">
    <span style="font-size:18px">News</span></span>
  </h3>
```

The `mc-toc-title` class is Mailchimp-style markup, and the button uses `mlContentButton`. The image is fixed at 220×134 pixels and carries `data-file-id="1041068"`. The README calls this "the old newsletter style" and says it is intentional.

The repository started as a plain-JavaScript library. The tag `1.0.0`, created on 15 September 2026 with the message "keeping the current state before AI breaks everything", still has the package name `atherdon-newsletter-js-layouts-typography`. The next day the source moved to TypeScript ("4.0.0 - TS rewamp"), and on 6 October 2026 version 5.0.0 was published to GitHub Packages as `@llazyemail/simple-tags`. That is still the only published version.

The current purpose is written down in [`simple-tags-integration-plan.md`](https://github.com/LLazyEmail/_trying_simple_tags/blob/main/simple-tags-integration-plan.md). A newer repository, [`postmark-transactional-template-simple`](https://github.com/LLazyEmail/postmark-transactional-template-simple), holds the **contract**: the prop types and function signatures of the email components, published as `@llazyemail/component-types`. This repository holds the **implementation**. The plan compared three options (keep two packages, copy the runtime into the Postmark repo, or merge into a monorepo) and recommended the first: the contract lives in one package, the functions live here and depend on it, and the Postmark repo installs both from the registry instead of copying code.

The README says the Postmark templates are "not wired to this package yet". So today `simple-tags` is a library waiting for its main consumer, and most of the recent work prepares that connection.

---

## The architecture in one picture

```mermaid
flowchart TD
  CT["@llazyemail/component-types 0.1.1<br/>props, component signatures,<br/>TypographyComponents, COMPONENT_KEYS"]

  subgraph Public["Public components: src/components/*.ts"]
    SEAM["Seam components<br/>italic, link, list, listItem, paragraph,<br/>strong, image, heading, title"]
    HAND["Hand-written components<br/>button2, separator, subtitle,<br/>paragraphComponentUpdated, imageLinked,<br/>mainTitleImage"]
  end

  BASE["base/*.ts<br/>normalize props into data objects"]
  LAYOUTS["layouts/default.ts<br/>newsletter inline styles"]
  MIN["layouts/minimal.ts<br/>plain semantic HTML"]
  FACTORY["factory.ts<br/>createComponents(layouts)"]
  ATOMS["atoms/<br/>text, link, image, spacer, divider"]
  HELP["helpers.ts<br/>EMAIL_CLIENT_STYLES, LINK_STYLE, IMAGE_STYLE"]
  ESC["escape.ts<br/>escapeHtml / escapeAttr"]
  MAP["components.ts<br/>default export<br/>satisfies TypographyComponents"]

  subgraph Tags["Structured API"]
    TR["tags/render.ts<br/>renderTag, EmailRenderer"]
    PIPE["pipeline.ts<br/>Pipeline"]
    ERR["errors.ts<br/>RenderError"]
  end

  IDX["src/index.ts"]
  BUILD["tsup"]
  DIST["dist/<br/>index.cjs.js, index.es.js,<br/>index.iife.js, index.d.ts"]

  CT -. types .-> SEAM
  CT -. types .-> HAND
  CT -. types .-> MAP
  SEAM --> BASE --> LAYOUTS
  MIN --> FACTORY
  LAYOUTS --> FACTORY
  LAYOUTS --> ATOMS
  HAND --> ATOMS
  HELP --> LAYOUTS
  ESC --> ATOMS
  SEAM --> MAP
  HAND --> MAP
  ATOMS --> MAP
  MAP --> IDX
  FACTORY --> IDX
  TR --> IDX
  PIPE --> IDX
  ERR --> TR
  IDX --> BUILD --> DIST
```

There are really three APIs in one package:

1. **The component map**, the default export: fifteen typography components plus an `atoms` bag. This is the API the Postmark contract describes.
2. **The layout seam**, `createComponents(layouts)`, which builds a themed set of nine components from any object that implements `Layouts`.
3. **The tag renderer**, `renderTag` and `EmailRenderer`, a separate structured API for blocks such as headers, heroes and two-column rows, plus a tiny `Pipeline` for string transforms.

---

## Layer 1: atoms

`src/components/atoms/` holds five small builders: `text`, `link`, `image`, `spacer` and `divider`. They know nothing about newsletter styling. Each takes optional props with defaults and returns a tag.

`text` is the most general one. It takes a `tag` name that defaults to `p`, plus optional `style`, `className` and a raw `attributes` string:

```ts
return `<${tag}${classAttr}${styleAttr}${extraAttr}>${content}</${tag}>`;
```

That makes it useful as a wrapper. The image component uses it three times to build the `<p><span><span>…` chrome around an image.

The atoms were added on 19 March 2026 in [`1a32f69`](https://github.com/LLazyEmail/_trying_simple_tags/commit/1a32f69) ("feat(components): add Level 1 atom components and atoms namespace"). They were converted to TypeScript on 22 September 2026, and exported from the package entry on 6 October 2026 in [`d293fd6`](https://github.com/LLazyEmail/_trying_simple_tags/commit/d293fd6).

Each atom also exports a deprecated prop type alias. For example, `link.ts` ends with:

```ts
/** @deprecated Use LinkAtomProps. Removed in the next major. */
export type LinkProps = LinkAtomProps;
```

That rename came in 6.0.0, because the atom types and the contract types used the same names for different shapes. The changelog explains: "Atom prop types are renamed to `TextAtomProps`, `LinkAtomProps`, `ImageAtomProps`, `SpacerAtomProps`, and `DividerAtomProps`."

---

## Layer 2: the public components

`src/components.ts` assembles the default export. It imports fifteen components, one per file, adds the `atoms` bag, and ends with the line that ties the package to the contract:

```ts
export default typographyComponents satisfies TypographyComponents;
```

If the contract in `@llazyemail/component-types` changes, or a component here stops matching its signature, `tsc` fails in this repository instead of in a consumer. `tests/catalog.test.ts` checks the same thing at runtime by looping over `COMPONENT_KEYS` and asserting that each key is a function on the default export.

The fifteen components fall into two groups.

### Components on the base/layout seam

Nine components go through two steps: a **base** function that normalizes props into a plain data object, and a **layout** function that turns that data into markup. `heading.ts` is typical:

```ts
const headingComponent: HeadingComponent = ({ content }) => {
  const data = baseHeading({ content });
  return headingLayout(data);
};
```

And `baseHeading` does almost nothing except label the data:

```ts
export const baseHeading = ({ content }: BaseHeadingProps) => {
  return {
    type: 'heading',
    content,
  };
};
```

The nine are italic, link, list, list item, paragraph, strong, image, heading and title. The changelog for 6.1.0 records the last step: "The template set now goes through base then layout: italic, link, list, strong, image, and title join heading, paragraph, and listItem." That landed in [#135](https://github.com/LLazyEmail/_trying_simple_tags/pull/135) on 28 November 2026.

### Hand-written components

Six components still build their markup directly:

| Component | File | What it emits |
| --- | --- | --- |
| `buttonComponent` | `button2.ts` | an `<a class="mlContentButton">` built with `stringify-attributes` |
| `separatorComponent` | `separator.ts` | a centered image, or `<em>***</em>` when no `src` is given |
| `subtitleComponent` | `subtitle.ts` | a left-aligned paragraph with `<strong id="dofc6f2">` |
| `paragraphComponentUpdated` | `paragraphComponentUpdated.ts` | a justified `<div>` with an image above the text |
| `imageLinkedComponent` | `imageLinked.ts` | the link atom wrapped around the image atom |
| `mainTitleImageComponent` | `mainTitleImage.ts` | the same output as `imageComponent` |

The README explains why some stay hand-written: "Button, separator, subtitle, and the updated paragraph stay hand-written; they are Postmark blocks or unused by templates."

### Images and linked images

Images had a real design bug, tracked in issue [#84](https://github.com/LLazyEmail/_trying_simple_tags/issues/84) ("imageLinked issue", now closed). On 6 and 7 October 2026 a series of commits split the two ideas apart. `imageComponent` now renders an image and nothing else. `imageLinkedComponent` is the anchor around that same image. The README is firm about it: "Do not fold the link back into the image."

`imageLinkedComponent` defaults `href` to the literal placeholder `{href}`, which newsletter templates replace later:

```ts
const imageLinkedComponent: ImageLinkedComponent = ({
  src,
  altText,
  href = '{href}',
}) => {
  const img = renderEmailImage({ src, altText });
  const anchor = link({
    href: escapeAttr(href),
    target: '_blank',
    content: img,
    style: LINK_STYLE,
  });

  return wrapEmailImage(anchor);
};
```

Both image paths share `renderEmailImage` and `wrapEmailImage` from `image.ts`, so the linked and unlinked versions get identical image markup. `tests/image-boundary.test.ts` locks that boundary.

---

## Layer 3: layouts and the factory

The seam exists so that a different theme can reuse the same components. [`docs/ABSTRACTION.md`](https://github.com/LLazyEmail/_trying_simple_tags/blob/main/docs/ABSTRACTION.md) describes it as "a two-layer architecture for typography components, separating data/logic from presentation/layout."

`src/components/factory.ts` defines the theme interface:

```ts
export interface Layouts {
  italicLayout: (data: { content: string }) => string;
  linkLayout: (data: { href: string; content: string }) => string;
  listLayout: (data: { content: string }) => string;
  listItemLayout: (data: { content: string }) => string;
  paragraphLayout: (data: { content: string }) => string;
  strongLayout: (data: { content: string }) => string;
  imageLayout: (data: { src: string; altText: string }) => string;
  headingLayout: (data: { content: string }) => string;
  titleLayout: (data: { content: string }) => string;
}
```

`createComponents(layouts)` returns nine functions named `italic`, `link`, `list`, `listItem`, `paragraph`, `strong`, `image`, `heading` and `title`. Each one runs its base function and then the matching layout. Note the names: the factory drops the `Component` suffix.

The package ships two layout sets, and since [#150](https://github.com/LLazyEmail/_trying_simple_tags/pull/150) both are exported from the entry as namespaces:

```ts
export * as defaultLayouts from './components/layouts/default';
export * as minimalLayouts from './components/layouts/minimal';
```

- **Default layouts** reproduce the newsletter markup. `tests/seam-parity.test.ts` checks that `createComponents(defaultLayouts)` returns exactly the same strings as the public components, for all nine.
- **Minimal layouts** produce plain semantic HTML. I ran them against the built package: `createComponents(minimalLayouts).paragraph({ content: 'Hello' })` returns `<p>Hello</p>`, italic returns `<em>Hello</em>`, and strong returns `<b>Hello</b>`.

The planned Postmark adoption uses exactly this seam. The integration plan proposes that the Postmark repo writes its own `postmarkLayout` with class-based markup (`f-fallback`, `button`), builds `t = createComponents(postmarkLayout)`, and lets templates import `t`. The plan adds a useful rule: "Contract grows by semantics, never by styling." No `className` or `style` props go into `component-types`; the layout decides the classes.

One detail for readers of the docs: `docs/ABSTRACTION.md` still lists eight base components and does not mention `baseTitle`, and its examples describe the abstraction as internal. Open PR [#139](https://github.com/LLazyEmail/_trying_simple_tags/pull/139) rewrites that document to match the current seam.

---

## Escaping: who owns what

Version 6.0.0 was a "Breaking correctness release". Its changelog entry says: "`escapeAttr` and `escapeHtml` now escape ampersand, less-than, greater-than, and double quote." The helper lives in `src/escape.ts`:

```ts
export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '\u0026amp;')
    .replace(/</g, '\u0026lt;')
    .replace(/>/g, '\u0026gt;')
    .replace(/"/g, '\u0026quot;');

export const escapeAttr = escapeHtml;
```

The replacements are written as Unicode escapes, so the source never contains a literal entity that a tool might "fix".

[`SECURITY.md`](https://github.com/LLazyEmail/_trying_simple_tags/blob/main/SECURITY.md) states the boundary: "It escapes attribute values it owns (`src`, `alt`, linked `href`, and tag text). Nested component content is trusted HTML so components can wrap each other. Callers escape text before passing it as `content`."

That rule is what makes composition work. A list is built by concatenating list items:

```ts
listComponent({
  content: listItemComponent({ content: 'One' }) + listItemComponent({ content: 'Two' }),
});
```

If `listComponent` escaped its `content`, the `<li>` tags would turn into visible text. So content is passed through, and attributes are escaped. I checked the attribute side on the built package: `imageLinkedComponent({ …, href: 'https://example.com/?a=1&b=2' })` writes `href="https://example.com/?a=1&amp;b=2"`.

---

## The second API: tags, renderers and the pipeline

`src/tags/render.ts` is a different style of API. Instead of calling functions, you describe blocks as objects with a `kind` field, and a dispatcher renders them. The union is in `types/tags.ts`:

```ts
export type Tag = HeaderTag | FooterTag | ContentBlockTag | TwoColumnLayout | HeroSection;
```

`renderTag` switches on `kind` and sends each tag to its renderer: `headerRenderer`, `footerRenderer`, `contentBlockRenderer`, `twoColumnRenderer` or `heroRenderer`. The `default` branch assigns the value to `never`, so adding a new tag kind without a renderer is a compile error, and at runtime it throws.

Required text is validated. `requireText` rejects missing or blank values with a `RenderError`, whose message is prefixed with the tag name:

```text
RenderError: [footer] text is required
RenderError: [tag] unsupported tag {"kind":"banner"}
```

Here is real output from the built package:

```ts
renderTag({ kind: 'hero', title: 'Launch', subtitle: 'Today', imageSrc: 'https://example.com/h.png', align: 'center' });
// <section style="text-align:center"><img src="https://example.com/h.png" alt="" /><h1>Launch</h1><p>Today</p></section>

renderTag({ kind: 'two-column', left: '<p>L</p>', right: '<p>R</p>' });
// <table …><tr><td …padding-right:8px><p>L</p></td><td …padding-left:8px><p>R</p></td></tr></table>

new EmailRenderer().renderAll([
  { kind: 'header', text: 'Welcome' },
  { kind: 'content', content: '<p>Body</p>' },
  { kind: 'footer', text: 'Bye' },
]);
// <h1>Welcome</h1><div><p>Body</p></div><footer>Bye</footer>
```

The two-column renderer uses a `<table>`, which is the reliable way to put columns side by side in email. Its `gap` defaults to 16 pixels, split into 8 pixels of padding on each side. The tag renderer escapes ids, class names, styles, header and footer text, and hero titles, subtitles and image attributes.

`Pipeline` in `src/pipeline.ts` is the smallest piece in the package: it runs an array of `(input: string) => string` steps with `reduce`.

The typed contracts for tags, layouts, renderers and the pipeline were added on 6 October 2026 in [`92c0432`](https://github.com/LLazyEmail/_trying_simple_tags/commit/92c0432). The README says these types "stay internal to this package until a second consumer needs them", although the functions themselves are exported.

There is also an experiment that is not wired in: `registry.ts` defines a `TemplateRegistry` keyed by template name, and `templates/welcomeEmail.ts` defines a `WelcomeEmail` template. Both arrived on 16 September 2026 in [`8f7b161`](https://github.com/LLazyEmail/_trying_simple_tags/commit/8f7b161), whose message ends with "(not exported)". The registry file still ends with a commented-out usage example.

---

## TypeScript packaging and the build

The source is TypeScript, built with tsup 9. `tsup.config.js` defines two builds from the same entry, `src/index.ts`:

| File | Format | `package.json` field |
| --- | --- | --- |
| `dist/index.cjs.js` | CommonJS | `main`, and `require` in `exports` |
| `dist/index.es.js` | ESM | `module`, and `import` in `exports` |
| `dist/index.iife.js` | Browser IIFE, global `newsletterLayoutsTypographyPlainJS` | `browser` |
| `dist/index.d.ts` | Types | `types` |

The build also writes `dist/index.d.cts` and source maps. The IIFE global name is a leftover from the old package name, `atherdon-newsletter-js-layouts-typography`. The build moved from Rollup to tsup on 14 September 2026 in [#64](https://github.com/LLazyEmail/_trying_simple_tags/pull/64).

A few packaging choices stand out:

- `"files": ["dist"]`, so the published tarball contains only the build output.
- `"sideEffects": false`, which lets bundlers drop unused components.
- `"engines": { "node": ">=24" }`, while `.nvmrc` and CI use Node 26.
- `"type": "module"`.
- Two runtime dependencies: `@llazyemail/component-types` pinned to `0.1.1`, and `stringify-attributes` `^5.0.0`.

`@llazyemail/component-types` ships raw `.ts` files (`"types": "./src/index.ts"`), so this package only imports types from it. `tsconfig.json` uses `moduleResolution: "bundler"` and `allowImportingTsExtensions`, with `"strict": false`. It excludes the legacy fixture files named `*.te-st.js` and `*.tezt.js`.

`stringify-attributes` had no types, and 6.0.0 removed a `declare module '*'` catch-all that made every untyped import `any`. The replacement is `src/stringify-attributes.d.ts`, an explicit declaration for that one module.

The public entry, `src/index.ts`, exports the default component map, the atoms and their prop types, the component prop types re-exported from `@llazyemail/component-types`, `createComponents` and `Layouts`, the two layout namespaces, `renderTag`, `EmailRenderer`, the five tag renderers, `Pipeline`, `RenderError`, and the tag and pipeline types.

---

## Tests

The suite runs on Vitest. On `main` at `7869de7`, `npm run verify` passed locally: Prettier check, ESLint, `tsc --noEmit`, **30 test files and 249 tests**, and the tsup build.

The tests are organized by purpose rather than only by file:

- **Output baseline.** `tests/components.snapshot.test.ts` holds 14 snapshots under the name "typography components — output baseline (pre-TS-conversion)". They were written to prove the TypeScript rewrite did not change the markup, and they still guard the default output.
- **Contract.** `catalog.test.ts` checks every `COMPONENT_KEYS` entry, and `index.exports.test.ts` checks the exports.
- **Seam.** `seam-parity.test.ts` compares the default theme with the public components, and `abstraction.test.ts` exercises custom layouts, including the minimal set.
- **Boundaries.** `image-boundary.test.ts` keeps image and linked image separate, and `component-tags.test.ts` asserts the tag each component emits.
- **Escaping and errors.** `escape.test.ts`, `render-error.test.ts` and `tags.render.test.ts`.
- **Atoms and helpers.** `atoms.test.ts` (39 tests) and `helpers.test.ts` (32 tests).
- **Visual review.** `visual-review.test.ts` prints every component's HTML for a person to look at. The `visual-review.yml` workflow runs it with `npm run test:visual` and uploads `*.log` files as an artifact for 7 days.

There are also 15 older fixture files under `tests/` with names like `index.te-st.js` and `index.tezt.js`, next to `content.md` inputs. They date back to 2022 and import `markdown-regex` and `atherdon-callbacks`. Vitest does not pick them up, because its `include` is `tests/**/*.test.ts` and `tests/**/*.test.js`, and `tsconfig.json` excludes them from typecheck. They are kept in the tree but are not part of the suite.

CI (`.github/workflows/ci.yml`) runs one job, "Lint, Test, and Build", on Node 26: `npm ci`, `format:check`, `lint`, `typecheck`, `test` and `build`. The install step sets `NODE_AUTH_TOKEN` from `GITHUB_TOKEN`, because `.npmrc` points the `@llazyemail` scope at GitHub Packages. The latest CI run on `main` passed.

---

## Publishing to GitHub Packages, and the 6.1.0 gap

Releases are meant to be automatic. [`docs/RELEASING.md`](https://github.com/LLazyEmail/_trying_simple_tags/blob/main/docs/RELEASING.md) describes three steps: bump `version` in `package.json` on the pull request, merge to `main`, and let `.github/workflows/npm-publish.yml` do the rest. That workflow typechecks, builds, tests, packs, creates a `v<version>` GitHub Release and publishes to `https://npm.pkg.github.com`. If the tag or version already exists, the step is skipped. A manual run can set `dry_run` to pack only.

In practice, 6.0.0 and 6.1.0 have not been published. The GitHub Packages API lists one version of `simple-tags`, `5.0.0`, published on 6 October 2026, and the latest GitHub Release is `v5.0.0`.

The reason is visible in the workflow runs. Every "Publish to GitHub Packages" run on `main` since [#132](https://github.com/LLazyEmail/_trying_simple_tags/pull/132) added the `@llazyemail/component-types` dependency on 28 November 2026 has failed or been cancelled. The three runs earlier that day, while the package was still at 5.0.0 and had no registry dependency, succeeded. The [latest one](https://github.com/LLazyEmail/_trying_simple_tags/actions/runs/52100599713), after #180 merged on 27 December 2026, failed at `npm ci --no-audit --no-fund` with:

```text
npm error code E401
npm error 401 Unauthorized - GET https://npm.pkg.github.com/@llazyemail%2fcomponent-types
```

I hit the same error locally: a plain `npm ci` failed with 401 until I supplied a token through `NODE_AUTH_TOKEN`. The publish workflow's install step does not set that variable, while `ci.yml` does.

Draft PR [#183](https://github.com/LLazyEmail/_trying_simple_tags/pull/183), "fix(ci): pass NODE_AUTH_TOKEN to npm ci in publish workflow", adds `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` to that install step. Both CI checks pass on it. Once it merges, the next push to `main` should create `v6.1.0` and publish `@llazyemail/simple-tags@6.1.0`. The publish step itself has not run successfully since 5.0.0, so that part still needs to be confirmed after the merge.

---

## Real examples from the history

### Keeping the old tests

Issue [#75](https://github.com/LLazyEmail/_trying_simple_tags/issues/75), now closed, is titled "roll back all the tests that AI deleted as we need those - i was battletested tests". The snapshot suite named "pre-TS-conversion" comes from the same instinct: before letting tools rewrite the library, freeze the output it produces today.

### Splitting image from linked image

The October 2026 image commits show a small API getting clearer. Before them, the default image layout wrapped the image in a placeholder anchor. After them, the image is just an image, and the link is a separate component built from the link atom. The tests were updated in the same series to assert both sides.

### Moving the contract out

On 28 November 2026, [#132](https://github.com/LLazyEmail/_trying_simple_tags/pull/132) made the package depend on `@llazyemail/component-types`, pointed the component files at it, and deleted the local `types/components.ts`. The same day brought 6.0.0 ([#133](https://github.com/LLazyEmail/_trying_simple_tags/pull/133)), the README rewrite ([#134](https://github.com/LLazyEmail/_trying_simple_tags/pull/134)), the layout seam ([#135](https://github.com/LLazyEmail/_trying_simple_tags/pull/135)) and a run of small hygiene PRs, #138 to #166.

### Shared automation

The auto-rebase workflow was added in [#178](https://github.com/LLazyEmail/_trying_simple_tags/pull/178) and moved to [`LLazyEmail/pr-rebase`](https://github.com/LLazyEmail/pr-rebase) in [#180](https://github.com/LLazyEmail/_trying_simple_tags/pull/180) on 27 December 2026. It now calls `reusable-auto-rebase.yml@v1`.

---

## Design decisions and trade-offs

1. **Pure functions over a template language.** Every component is `(props) => htmlString`. There is nothing to configure and nothing to initialize, and the output is easy to snapshot.
2. **Contract and implementation in separate packages.** `component-types` owns the shapes, `simple-tags` owns the markup, and `satisfies TypographyComponents` makes drift a compile error.
3. **Content is trusted HTML, attributes are escaped.** This lets components nest, at the cost of requiring callers to escape plain text before passing it as `content`.
4. **Themes through layouts, not props.** A new look is a new `Layouts` object passed to `createComponents`, not new styling options on the contract.
5. **Keep the old markup.** The default output keeps Mailchimp-style classes, fixed image sizes and the `{href}` placeholder, so existing newsletter output stays byte-for-byte the same.
6. **Finish the seam only where templates need it.** Nine components are on the seam; the rest stay hand-written until a consumer needs them themed.

---

## How to use it

Install from GitHub Packages:

```ini
@llazyemail:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

```bash
npm install @llazyemail/simple-tags
```

Remember that the registry currently serves 5.0.0, not 6.1.0.

```ts
import typography, { createComponents, minimalLayouts } from '@llazyemail/simple-tags';

const body =
  typography.titleComponent({ content: 'Weekly' }) +
  typography.paragraphComponent({
    content: typography.linkComponent({ href: 'https://example.com', content: 'Read' }),
  });

const plain = createComponents(minimalLayouts);
plain.paragraph({ content: 'Hello' }); // <p>Hello</p>
```

To contribute, [`CONTRIBUTING.md`](https://github.com/LLazyEmail/_trying_simple_tags/blob/main/CONTRIBUTING.md) asks for one change per pull request and this loop, which `npm run verify` runs in one command:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

There is no `AGENTS.md` on `main` yet. Draft [#174](https://github.com/LLazyEmail/_trying_simple_tags/pull/174) adds one. The existing [`.github/copilot-instructions.md`](https://github.com/LLazyEmail/_trying_simple_tags/blob/main/.github/copilot-instructions.md) is out of date: it still describes "a plain-JavaScript typography component library (`atherdon-newsletter-js-layouts-typography`)" with `src/index.js`.

---

## Lessons learned

1. **A snapshot taken before a rewrite is cheap insurance.** The "pre-TS-conversion" baseline made the move from JavaScript to TypeScript checkable.
2. **Same name, different shape is a trap.** Atom `LinkProps` and contract `LinkProps` collided, and 6.0.0 had to rename the atom types.
3. **A catch-all module declaration hides missing types.** `declare module '*'` made untyped imports silently `any`.
4. **Publishing needs the same credentials as CI.** The publish workflow installed dependencies without the token that CI passes, and that one missing line kept two releases unpublished.
5. **Docs drift faster than code.** The abstraction doc, the Copilot instructions and one README table describe earlier states of the seam.

---

## What's next

There are 18 open pull requests in the repository. Draft [#182](https://github.com/LLazyEmail/_trying_simple_tags/pull/182) adds a next-cycle execution plan with a proposed merge order and decisions.

- **Publish 6.1.0.** [#183](https://github.com/LLazyEmail/_trying_simple_tags/pull/183) fixes the install step in the publish workflow.
- **Compose helper.** [#181](https://github.com/LLazyEmail/_trying_simple_tags/pull/181) adds `composeEmail(sections)` and a `ComposeSection` type. It turns a list of `title`, `paragraph`, `button`, `link` and `tags` sections into one HTML string, using the typography components and `EmailRenderer`.
- **Docs and examples.** [#174](https://github.com/LLazyEmail/_trying_simple_tags/pull/174) adds `AGENTS.md`, [#176](https://github.com/LLazyEmail/_trying_simple_tags/pull/176) adds runnable examples under `examples/`, [#177](https://github.com/LLazyEmail/_trying_simple_tags/pull/177) adds `docs/architecture.md` and edge-case tests, and [#139](https://github.com/LLazyEmail/_trying_simple_tags/pull/139) rewrites `docs/ABSTRACTION.md`.
- **Tests and tooling.** [#175](https://github.com/LLazyEmail/_trying_simple_tags/pull/175) adds tag renderer edge-case tests, [#158](https://github.com/LLazyEmail/_trying_simple_tags/pull/158) adds a coverage script, and [#147](https://github.com/LLazyEmail/_trying_simple_tags/pull/147) extends the Prettier check to tests and docs.
- **Cleanup.** [#136](https://github.com/LLazyEmail/_trying_simple_tags/pull/136) removes `buildImageAttributes` and `buildImageWrapper` from `src/helpers.ts`, which no `src/` file calls.
- **Dependency updates.** Renovate PRs [#168](https://github.com/LLazyEmail/_trying_simple_tags/pull/168), [#170](https://github.com/LLazyEmail/_trying_simple_tags/pull/170), [#171](https://github.com/LLazyEmail/_trying_simple_tags/pull/171), [#172](https://github.com/LLazyEmail/_trying_simple_tags/pull/172), [#173](https://github.com/LLazyEmail/_trying_simple_tags/pull/173) and [#179](https://github.com/LLazyEmail/_trying_simple_tags/pull/179).

The README hierarchy table also lags behind the code: it lists `linkComponent` and `imageComponent` as built from atoms, while the same README and the 6.1.0 changelog say the template set sends them through base and layout.

After publishing, the bigger step is adoption: the Postmark repo writing its own layout and calling `createComponents`.
