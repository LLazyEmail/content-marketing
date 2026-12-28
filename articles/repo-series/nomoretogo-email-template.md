---
title: "A Newsletter That Became a Test Fixture: How nomoretogo_email_template Builds the No More To-Go Email, and Why It Doesn't Render Today"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [html-email, nx, monorepo, nodejs, testing]
series: repo-series
repo: https://github.com/LLazyEmail/nomoretogo_email_template
---

# A Newsletter That Became a Test Fixture: How nomoretogo_email_template Builds the No More To-Go Email, and Why It Doesn't Render Today

*Part of a series on the repositories behind LLazyEmail. [generate-template](./generate-template.md) is the engine that renders named templates to HTML, and [markup-generator](./markup-generator.md) writes the result to disk. This article is about one of the real templates that engine has to keep rendering: the No More To-Go weekly menu newsletter.*

---

## The hook: the build is green, and the email still doesn't render

On 28 December 2026 the last commit on `main` of [nomoretogo_email_template](https://github.com/LLazyEmail/nomoretogo_email_template) is `5e67718f`, the merge of #637. Node.js CI builds the workspace on Node 22, 24 and 26, and all three jobs pass. ESLint, CodeQL and TODO to Issue pass too.

Then you try to actually produce the newsletter. I ran `npm ci` in `template/` on Node 24 and loaded the package that assembles the email:

```text
$ node -e "require('nmtg-template-display')"
TypeError: Cannot convert undefined or null to object
    at Object.entries (<anonymous>)
    at stringifyAttributes (.../stringify-attributes/index.js:6:34)
    at linkComponent (.../html-typography-tags/src/components/link.js:11:62)
    at Object.<anonymous> (.../html-typography-tags/src/index.js:45:37)
```

No HTML comes out. A green build and a broken render can both be true here, and understanding why means understanding how this repository is put together: which code is compiled, which code is loaded from npm, and which parts of the email are still placeholders.

This article walks through that, from the original MailerLite newsletter to the repository's new job as a test fixture for the generator.

## What it is, and why it exists

`nomoretogo_email_template` is a public MIT-licensed repository created on 7 June 2022. It holds a component-based rebuild of one real email: the No More To-Go weekly menu newsletter titled "Korean Barbecue Beef | Pork Schnitzel | Bahn Mi Meatball Skewers". The README links the original HTML in the gallery repository, [free-email-templates-to-try](https://github.com/LLazyEmail/free-email-templates-to-try), under `01 Food & Recipes/nmgt/`.

The idea was to split that one large HTML file into small packages, each responsible for one layer:

- typography: links, buttons, paragraphs, bold text, headings;
- the outer shell: head, body and footer;
- the inner sections: header, logo, intro text, support block;
- the weekly menu layout: recipe cards in rows of two, the menu button, the instructions;
- a display layer that puts all of it together;
- a write layer that saves each part to a file.

The root README still lists those packages by their npm names, next to notes like "delete this module later" and an honest status line: "Sadly, in order to speed up process, we removed tests + Jest, Display class, Error class and component Universal class". Those notes are part of the history, and they are still accurate about the state of the tests.

### The new role: a generator test fixture

In December 2026 the repository got a second job. Issue [#663](https://github.com/LLazyEmail/nomoretogo_email_template/issues/663), "Treat as generate-template test fixture: document and render in CI", records the decision: "Per the owner (Dec 11, 2026), this repo is a key test case and a **test fixture for the generator**; it is not being archived." It is part of the roadmap in [free-email-templates-to-try#17](https://github.com/LLazyEmail/free-email-templates-to-try/issues/17).

The reasoning is simple. A generator is only as good as the templates it can render, and toy templates hide problems. This one has real content, six recipe cards, MailerLite table markup, several packages that depend on each other, and a hand-built layout. If the generator can render it, that means something.

The pull request that implements the first step, [#664](https://github.com/LLazyEmail/nomoretogo_email_template/pull/664), is open at the time of writing. It adds a README section at the top, a render script and a CI workflow. It deletes nothing.

## A short history

The git history has 1,332 commits on `main`, and it falls into three clear periods.

**June 2022 to March 2023: building the template.** The first commit is `1a2991bf` ("Initial commit", 7 June 2022). Over the next months the components, the display layer and the write scripts were built and reorganized many times, first as plain folders and then as an Nx workspace ("installing nx workspace again", `85b7656b`, 19 February 2023). CI arrived early: Node.js CI on 15 June 2022, CodeQL on 17 June, TODO to Issue on 20 June and ESLint on 21 June 2022. The last commit of this period is `16c30b9e` ("cleaning package", 12 March 2023). By year, 886 commits are from 2022 and 424 from 2023.

**2023 to October 2026: quiet, except for Dependabot.** Between March 2023 and October 2026 the only commits on `main` are dependency bumps. Four Dependabot pull requests from July and October 2023 are still open today (#626, #628, #629 and #633).

**October to December 2026: bringing it back.** 22 commits landed in 2026. On 29 October the workspace moved to `markup-generator` 4, set `engines.node` to `>=20` and switched CI to Node 22, 24 and 26 (`eaaf63c2`). On 3 November `markup-generator` went to `^4.1.0` (`3cd21456`, #637), and the `nmtg-typo` heading was fixed to pass the `attributes` object to `linkComponent` instead of an already stringified `attributesStr` (`ac2588e1`, #638). #637 was merged on 28 December 2026. On 16 November the expired Nx Cloud runner was removed and CI was documented (`54ebb5d0`, #639).

## Repository layout

The repository has 371 tracked files. Here is what matters:

| Path | What it is |
| --- | --- |
| `package.json` | Root manifest. Private, no dependencies. `build`, `test` and `lint` forward to `template/`. |
| `template/` | The active Nx 15 workspace (248 tracked files). This is where CI runs. |
| `template/packages/` | `display`, `html-typography-tags`, `inner`, `layout-weekly`, `nmtg-typo`, `outer`, `write`, `tm`, `tm-e2e` |
| `template/apps/` | `full-template` and `full-template-e2e` |
| `data/` | Five Markdown/MDX source variants (`01-source.md` to `05-source-weekly-menu.md`), `body.html`, `startTemplate.html`, `structure.xls` and 11 images |
| `bash/` | Three old helper scripts at the root |
| `100 OLD MAIN/` | 89 files of earlier versions (`1`, `2`, `copy-from-past`, `typography`), kept for reference |

Each package under `template/packages/` has its own `package.json` with the npm name it was published under:

| Nx project | npm package | Local version | Role |
| --- | --- | --- | --- |
| `html-typography-tags` | `html-typography-tags` | 5.3.2 | buttons, images, links, paragraphs, strong, lists |
| `nmtg-typo` | `nmtg-template-mailerlite-typography` | 7.0.1 | heading, subheading, separator, line break |
| `outer` | `nmtg-template-mailerlite-outertemplate` | 7.1.1 | head, body, footer, social panel, main wrapper |
| `inner` | `nmtg-template-mailerlite-inner` | 7.5.1 | top panel, logo, intro content, support section |
| `layout-weekly` | `nmtg-template-layout-weekly` | 1.1.1 | recipe cards, weekly menu container, instructions |
| `display` | `nmtg-template-display` | 2.5.1 | assembles the parts into HTML strings |
| `write` | `nmtg-template-write` | 0.2.1 | writes each part to a file |
| `tm` | `template-demo` | 1.0.0 | small Express demo server |
| `full-template` | `fulltemplate` | none | app entry that writes the head part |

## Architecture

The packages form a stack. Lower layers know nothing about the newsletter; upper layers know the content and the order.

```mermaid
flowchart TB
  subgraph content["Content and settings"]
    CFG["display/src/config.ts<br/>recipes, title, social links, footer data"]
    DATA["data/*.md, data/images/*<br/>sample content and images"]
  end

  subgraph low["Low-level HTML components"]
    HTT["html-typography-tags<br/>link, button, image, imageLink,<br/>paragraph, strong, list"]
    TYPO["nmtg-typo<br/>heading, subheading, separator"]
  end

  subgraph mid["Template sections"]
    OUTER["outer<br/>headComponent, bodyComponent,<br/>footerComponent, mainComponent"]
    INNER["inner<br/>TopPanelSection, tableHeaderBlockLogo,<br/>StaticContentComponent, SupportContainerComponent"]
    WEEKLY["layout-weekly<br/>recipesContainerComponent,<br/>WeeklyMenuContainerComponent,<br/>instructionContainerComponent"]
  end

  DISPLAY["display<br/>headHTMLString, contentHTMLString,<br/>WeeklyMenuHTMLString, BodyHTMLString,<br/>footerHTMLString, MainHTMLTemplate"]
  WRITE["write<br/>00_head ... 05_main<br/>writeFileParticle -> markup-generator"]
  APP["apps/full-template<br/>writes the head part"]
  NPM["npm registry<br/>published nmtg-* packages<br/>and html-typography-tags"]
  FIX["#664 render-fixture.cjs<br/>require('nmtg-template-display')"]

  HTT --> TYPO
  HTT --> OUTER
  HTT --> INNER
  HTT --> WEEKLY
  TYPO --> INNER
  TYPO --> WEEKLY
  CFG --> DISPLAY
  OUTER --> DISPLAY
  INNER --> DISPLAY
  WEEKLY --> DISPLAY
  DISPLAY --> WRITE
  DISPLAY --> APP
  WRITE --> MG["markup-generator<br/>writeGeneratedFile"]
  APP --> MG
  NPM -. "required at runtime by package name" .-> DISPLAY
  NPM --> FIX
```

The dotted line is the most important detail in the diagram. The TypeScript sources import each other by package name, for example `import { strongComponent } from 'html-typography-tags'`. `template/tsconfig.base.json` maps `@template/*` and `html-typography-tags` to local sources, but the source files do not use the `@template/*` names. So when Nx compiles a project with `tsc`, the emitted JavaScript still says `require("nmtg-template-layout-weekly")`, and Node resolves that to the published copy in `node_modules`.

I checked this in the build output: `dist/packages/layout-weekly/src/recipe/title.js` contains `require("html-typography-tags")`, and `dist/packages/display/src/content/weekly.js` contains `require("nmtg-template-layout-weekly")`. Editing a local package and rebuilding does not change what runs. Only publishing the package and updating the lockfile does.

That is why the local versions in the table above and the installed versions differ:

| Package | Local `package.json` | Installed from `template/package-lock.json` | Latest on npm |
| --- | --- | --- | --- |
| `html-typography-tags` | 5.3.2 | 5.0.0 | 5.3.0 |
| `nmtg-template-display` | 2.5.1 | 3.0.0 | 3.0.0 |
| `nmtg-template-layout-weekly` | 1.1.1 | 1.1.0 | 1.1.0 |
| `nmtg-template-mailerlite-inner` | 7.5.1 | 7.6.0 | 7.6.0 |
| `nmtg-template-mailerlite-outertemplate` | 7.1.1 | 7.0.0 | 7.0.0 |
| `nmtg-template-mailerlite-typography` | 7.0.1 | 7.0.0 | 7.0.0 |
| `markup-generator` | `^4.1.0` | 4.1.0 | 4.3.1 |

## How it works, step by step

### Step 1: the content lives in config, not in Markdown

The `data/` folder has five Markdown and MDX versions of the newsletter content, and the README links them as "Examples of source.md files". But those links point to `data/source.md`, `data/source-wrapped-recipes.md` and `data/source-front-matter.md`, while the files on `main` are named `data/01-source.md`, `data/02-source-wrapped-recipes.md` and `data/03-source-front-matter.md`. Nothing in `template/` reads the Markdown files today.

The content that is actually rendered is written into TypeScript. `template/packages/display/src/config.ts` holds the six recipes (id, link, image URL, title, text), the head title, the social links, the unsubscribe link and the footer data. The intro text ("We have a very diverse line-up of meals for this week...") and the "Get This Week's Menu" button are constants in `display/src/content/content.ts`, and the instructions ("Ingredients", "Weekend Prep") are constants in `display/src/content/weekly.ts`.

### Step 2: low-level components turn data into tags

`html-typography-tags` exports small functions such as `linkComponent`, `buttonComponent`, `imageLink`, `paragraphComponent` and `strongComponent`. In the 5.x versions they take one object, `{ attributes, content }`, and `stringify-attributes` turns the attributes object into a string.

`nmtg-typo` builds on that. Its `heading.ts` calls `linkComponent({ content: params.textTitle, attributes })`. That call is the one fixed by `ac2588e1` on 3 November 2026; before it, the heading passed its arguments in the old shape.

### Step 3: sections build the weekly menu

`layout-weekly` is where the newsletter gets its shape. `recipesContainerComponent` in `src/recipe/container.ts` takes the recipes array and builds three rows with `recipeRowBlock(recipes[0], recipes[1])`, then `recipes[2]`/`recipes[3]` and `recipes[4]`/`recipes[5]`. A comment says this "can be made better with listToMatrix method", and that helper sits commented out in `src/recipe/utils.ts`.

Each recipe card (`src/recipe/recipe.ts`) is an image link plus a title line. The title line (`src/recipe/name.ts`) joins the title and subtitle with a `<br>` inside a centered paragraph. The title itself comes from `src/recipe/title.ts`:

```ts
const string = `<span style="font-size: 16px;">${title}</span>`;

return strongComponent(string);
```

`WeeklyMenuContainerComponent` puts the recipe rows, the menu button and a separator together. `display/src/content/weekly.ts` then appends the instructions block, and throws `WeeklyMenuHTMLString empty` if the menu is missing.

### Step 4: display assembles the parts

`display/src/index.ts` exports six strings: `headHTMLString`, `contentHTMLString`, `WeeklyMenuHTMLString`, `BodyHTMLString`, `footerHTMLString` and `MainHTMLTemplate`. Each one is built when the module is imported, not when a function is called. That is why the fixture script says `nmtg-template-display` "builds the whole template at import time".

- `methods/head.ts` calls `headComponent({ titleHead })` from `outer`.
- `methods/header.ts` builds the "View in browser" top panel and the logo from `inner`.
- `content/content.ts` builds the intro with `StaticContentComponent` from `inner`.
- `methods/body.ts` wraps the header, the intro content and the weekly menu in `bodyComponent` from `outer`.
- `content/support-amazon-fresh.ts` builds the support block with `SupportContainerComponent` from `inner`.
- `methods/footer.ts` builds the social panel and footer, and computes `result = supportHTMLString + footerHTMLString`. But it exports only `footerHTMLString`, so `result` is never used.
- `methods/main.ts` calls `mainComponent` from `outer` to produce the full document.

### Step 5: the main document has placeholders for head and footer

`methods/main.ts` is short, and two lines explain a lot:

```ts
// import headHTMLString from './head';
const displayHead = 'xxx';

import BodyHTMLString from './body';

// import footerHTMLString from './footer';
const displayFooterHTML = 'xxx';
```

The real head and footer imports are commented out, and the strings `'xxx'` are passed instead. `mainComponent` in `outer` only checks that head, body and footer are non-empty strings, and `'xxx'` passes that check. So `MainHTMLTemplate` is a full HTML document whose head and footer are the literal text `xxx`.

### Step 6: write saves the parts

`write` has one script per part: `00_head.js`, `01_footer.js`, `02_body.js`, `03_content.js`, `04_weekly.js` and `05_main.js`. Each imports a string from `nmtg-template-display` and passes it to `writeFileParticle`. Since the October 2026 migration, `writeFileParticle` is a local shim in `write/src/writeFileParticle.js` that calls `writeGeneratedFile` from `markup-generator`, because `writeFileParticle` "was removed from markup-generator after v2.x".

There are two mismatches here. `02_body.js` uses a default import (`import BodyHTMLString from 'nmtg-template-display'`), but `display` only has named exports. And `05_main.js` imports `MainHTMLString`, while `display` exports `MainHTMLTemplate`. The app entry `apps/full-template/src/main.ts` writes only the head part.

## What the rendered email looks like

Because the published packages throw on import, I rendered the newsletter in a scratch copy of `node_modules`, outside the repository. I replaced `html-typography-tags` 5.0.0 with 5.3.0 and changed the string-style `strongComponent` calls to the object form, in the published `layout-weekly` and `inner` packages. Nothing in the repository was changed. With those three changes, both the published `nmtg-template-display` 3.0.0 and the locally built `dist/packages/display` load and export their strings:

| Export | Size (bytes) |
| --- | --- |
| `headHTMLString` | 128,838 |
| `contentHTMLString` | 43,282 |
| `WeeklyMenuHTMLString` (local build only) | 33,623 |
| `BodyHTMLString` | 83,899 |
| `footerHTMLString` | 8,404 |
| `MainHTMLTemplate` | 84,010 |

Three things stand out.

**The published display package exports less than the local source.** `nmtg-template-display` 3.0.0 exports five strings and has no `WeeklyMenuHTMLString`. The local `display/src/index.ts` exports six.

**`MainHTMLTemplate` is under Gmail's 102 KB clip limit, but only because the head is missing.** It is 84,010 bytes and starts like this:

```html
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 3.2//EN">    
    <html lang="en">
     xxx
     <body class="mlBodyBackground" ...
```

The head on its own is 128,838 bytes, mostly because `outer/src/components/head/blobHead.ts` embeds a font as base64. If the real head were put back, the full email would be well over 102 KB. The fixture check in #664 measures `MainHTMLTemplate` against that limit, so it would pass today on a document without its head.

**Recipe image links are broken in the output.** The rendered body contains 15 anchors whose attributes are numbered characters, for example `<a  0=" " 1="h" 2="r" 3="e" 4="f" 5="=" ...>`. The cause is in `html-typography-tags`: `imageLink` builds `attributes: stringifyAttributes(link_attributes)` and passes that string to `linkComponent`, which calls `stringifyAttributes` on it again. `Object.entries` on a string returns its indexes, so each character becomes an attribute. The recipe cards call `imageLink`, so the six recipe images are not clickable in this output.

To be fair to the fixture: it checks that the output is a non-empty string under 102 KB. It does not check that the head, the footer or the links are correct. That is fine for a first step, but it is worth knowing before the render step becomes blocking.

## The strongComponent quirk, and a third caller

The `strongComponent(string)` call is real, and it is in both the local source and the published package. `template/packages/layout-weekly/src/recipe/title.ts` line 15 returns `strongComponent(string)`, and the same line has been there since at least `bec0b4c7` ("clean up", 2 March 2023). The published `nmtg-template-layout-weekly` 1.1.0 has it in `src/recipe/title.js`. Meanwhile `strongComponent` in `html-typography-tags` 5.x destructures `{ attributes, content }` from its argument, and destructuring a string gives `undefined` attributes, which makes `stringify-attributes` throw.

#664 describes two problems: the demo code in `html-typography-tags@5.0.0` that calls `linkComponent` without attributes on import, and this `strongComponent(string)` call. The execution plan in [#666](https://github.com/LLazyEmail/nomoretogo_email_template/pull/666) says that with 5.3.0 alone, "the import error moves to `strongComponent` called from `nmtg-template-layout-weekly/src/recipe/title.js`", and concludes that both bumps are needed.

My scratch run confirms both of those steps, and found one more. After switching to 5.3.0 and patching `layout-weekly`, importing `nmtg-template-display` still failed:

```text
TypeError: Cannot convert undefined or null to object
    at stringifyAttributes (.../stringify-attributes/index.js:6:34)
    at strongComponent (.../html-typography-tags/src/components/strong.js:10:62)
    at createSupportTitle (.../nmtg-template-mailerlite-inner/src/components/supportSection/supportComponent.js:33:62)
    at supportMainBlock (.../supportComponent.js:93:27)
    at SupportContainerComponent (.../supportSection/container.js:6:43)
```

The local source has the same call: `template/packages/inner/src/components/supportSection/supportComponent.ts` line 41 returns `<h4>${strongComponent(title)}<br></h4>`. It runs on import because `display/src/methods/footer.ts` imports the support block, even though the footer string it exports does not include it and `main.ts` does not use the footer at all. So fixing the fixture render needs three changes in the published packages, not two: `html-typography-tags` 5.3.0, a fixed `nmtg-template-layout-weekly`, and a fixed `nmtg-template-mailerlite-inner`. After patching the third call, the packages loaded.

## CI: Node 22, 24 and 26, ESLint, CodeQL, TODO to Issue

There are four workflow files on `main`.

| Workflow | File | Trigger | What it does |
| --- | --- | --- | --- |
| Node.js CI | `.github/workflows/node.js.yml` | push and PR to `main` | In `template/`: `npm ci`, `npm run build` on Node 22.x, 24.x and 26.x, then `npm test` with `continue-on-error: true` |
| ESLint | `.github/workflows/eslint.yml` | push and PR to `main` | Node 24, `npm ci`, `npx nx run-many --target=lint --all` with `continue-on-error: true` |
| CodeQL | `.github/workflows/codeql-analysis.yml` | push and PR to `main`, weekly on Tuesday 10:41 UTC | Code scanning for JavaScript |
| TODO to Issue | `.github/workflows/todo.yml` | push and PR to `main` | `alstr/todo-to-issue-action@v4.9.1` turns new `TODO` comments into issues |

Pull requests also get a `security/snyk` status and a `CodeQL` status from GitHub code scanning. There is no Snyk workflow file in the repository; the status comes from the Snyk integration.

Two steps are non-blocking on purpose. The README says the old Jest tests were removed during the Nx migration, and the leftover specs import paths that no longer exist. On Node 24, `npm test` fails in five projects (`nmtg-typo`, `html-typography-tags`, `inner`, `outer`, `write`): 7 spec files pass and 11 fail. Issue [#641](https://github.com/LLazyEmail/nomoretogo_email_template/issues/641) asks whether to keep and fix them, delete them, or leave them non-blocking, and it is still open. Lint fails in `outer`, `display` and `full-template-e2e`.

Nx runs locally. `template/nx.json` uses the default task runner, and `54ebb5d0` removed the Nx Cloud runner that had expired. `npm run build` runs `npx nx run-many --target=build` and builds 9 projects.

#664 adds a fifth workflow, `render-fixture.yml`, which runs `template/fixture/render-fixture.cjs` on Node 24. The render step is `continue-on-error: true` because the render fails today, and the job writes the result to the summary and uploads `template/fixture/out/`.

## Dependency maintenance reality

`template/` has both `package-lock.json`, which CI installs from, and `yarn.lock`. There are 19 lockfiles in the repository, including nested ones in packages and the legacy lockfiles in `100 OLD MAIN/`. The two main lockfiles are not in sync: `template/package-lock.json` has `markup-generator` 4.1.0, while `template/yarn.lock` still resolves `markup-generator@^4.0.0` to 4.0.0. Running `npm ci` with npm 11 on Node 24 also rewrote `template/yarn.lock` in my checkout.

Dependabot reports 594 open alerts: 29 critical, 280 high, 212 medium and 73 low. Most are in `template/package-lock.json` (197) and `template/yarn.lock` (214), and 129 are in `100 OLD MAIN/` lockfiles.

There are 28 open pull requests: 24 from Dependabot and 4 others (#664, #640, #666, #667). The Dependabot pull requests fall into groups:

- **Green and current:** #658 (axios), #651 (qs and express), #649 (body-parser and express), #646 (terser).
- **Stale, failing builds:** #665, #661, #660, #659, #657, #656, #655, #654, #653, #650, #648 and #647 fail `build (22.x)`, `build (24.x)` and `build (26.x)`. The plan in #666 explains that they were branched before the November fixes and need a rebase.
- **`@nrwl/node` 15 to 19:** #662, #652, #645 and #643 fail only `build (22.x)`, at `npm ci`.
- **From 2023:** #626 (tough-cookie) and #629 (word-wrap) have no checks; #628 (semver) and #633 (postcss) conflict with `main` and are superseded by #640.

## Design decisions and trade-offs

**Many small packages.** Splitting one email into typography, outer, inner, layout, display and write made each piece small. The cost is a web of published packages whose versions have to match, and a runtime that loads published copies instead of local sources.

**Build-time content.** Keeping recipes and texts in `config.ts` made the template easy to change by hand, but the Markdown sources in `data/` are not connected to the render. A generator fixture that takes content as input will need that link.

**Import-time rendering.** Building strings when a module loads is simple, but any error anywhere in the graph, even in a part that is not used, stops the whole render. The support block is the example.

**Non-blocking tests and lint.** Keeping stale checks visible without failing CI is honest, but it means CI does not protect behavior. The build only proves that TypeScript compiles.

**Legacy kept in place.** `100 OLD MAIN/` and the modules marked "delete this module later" are still there. That keeps history recoverable, and it also keeps 129 Dependabot alerts alive.

## How to work on it

```bash
git clone https://github.com/LLazyEmail/nomoretogo_email_template
cd nomoretogo_email_template/template
npm ci
npm run build        # npx nx run-many --target=build, 9 projects
npm test             # leftover Jest specs fail; non-blocking in CI
```

Use Node 20 or newer; `.nvmrc` says 24. After installing, check `git status`, because `npm ci` can change `template/yarn.lock`. Use Nx project names (`display`, `layout-weekly`) in Nx commands, not npm package names. Remember that changing a local package does not change what `require()` loads until the package is published.

## Lessons learned

- **A green build is not a working render.** Compiling TypeScript does not load the published dependencies, so the import-time errors never show up in `npm run build`.
- **Path aliases only help if the imports use them.** Mapping `html-typography-tags` to local sources does nothing when the emitted code still resolves to `node_modules`.
- **Fix one layer at a time, and re-run.** Each fix in the dependency chain moved the error to the next caller. Only running the render after each change showed the third `strongComponent(string)` call.
- **Check what a fixture actually asserts.** "Non-empty and under 102 KB" would pass a document with `xxx` instead of its head.

## What's next

These are the open items, based on the open pull requests and issues on 29 December 2026:

1. **Merge [#664](https://github.com/LLazyEmail/nomoretogo_email_template/pull/664)** (generator test fixture: README section, `render-fixture.cjs`, `render-fixture.yml`). It is mergeable, and all 9 checks pass.
2. **Merge [#640](https://github.com/LLazyEmail/nomoretogo_email_template/pull/640)** (postcss and semver bumps in `template/package-lock.json`, superseding #628 and #633). It is mergeable, and all 8 checks pass.
3. **Review the drafts [#666](https://github.com/LLazyEmail/nomoretogo_email_template/pull/666)** (next-cycle execution plan, with five yes/no decisions) and **[#667](https://github.com/LLazyEmail/nomoretogo_email_template/pull/667)** (`AGENTS.md` guide for AI agents). Both are green and mergeable.
4. **Make the fixture render.** Besides `html-typography-tags` 5.3.0 and `nmtg-template-layout-weekly`, `nmtg-template-mailerlite-inner` also needs its `strongComponent(title)` call fixed and released. After that, the render step can drop `continue-on-error`.
5. **Decide what the fixture should check.** Put the real head and footer back into `methods/main.ts`, deal with the head size against the 102 KB limit, and fix the `imageLink` attributes so recipe images link correctly.
6. **Triage Dependabot.** Merge the four green pull requests one at a time, rebase the 12 stale ones and #626/#629, and decide on the four `@nrwl/node` pull requests.
7. **Answer [#641](https://github.com/LLazyEmail/nomoretogo_email_template/issues/641)** about the leftover Jest tests, and fix the README links to the `data/` examples.

A real newsletter is a good fixture precisely because it is messy. It shows version drift, placeholder code and broken links that a clean example never would. The next step is to make it render, and then to make the check strict enough to notice when it renders wrong.
