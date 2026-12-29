---
title: "843 Pull Requests and a Wheel We Reinvented on Purpose: How markdown-to-email Generated a Newsletter"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [javascript, markdown, html-email, regex, open-source]
series: repo-series
repo: https://github.com/LLazyEmail/markdown-to-email
---

# 843 Pull Requests and a Wheel We Reinvented on Purpose: How markdown-to-email Generated a Newsletter

*Part of a series on the repositories behind LLazyEmail. Most articles in this series describe code written or rebuilt in 2026. This one goes back to where the whole organization started: a 2020 tool that turned a Markdown file into a sponsored HackerNoon newsletter, and that a small team of volunteers worked on for two and a half years.*

---

## The hook: human errors on deadline

The README of [markdown-to-email](https://github.com/LLazyEmail/markdown-to-email) has a section with a title that no style guide would allow: "Reasons to use generator instead of pretending that human errors didnt exists(especially human reactions on deadlines)". Under it are two screenshots of mistakes in sent emails.

That is the motivation in one line. A weekly newsletter is assembled by a person, under time pressure, by pasting text, links, images and sponsor blocks into an HTML template. Every week there is a chance to break a table, forget an `alt` attribute or put the sponsor block in the wrong place. A generator that takes a Markdown file and produces the finished HTML removes most of those chances.

The repository has 2,133 commits on `main`, 844 pull requests and 735 issues. The first commit is from 7 October 2020 and the last merge is from 13 March 2023. It has 8 stars and 12 forks.

This walkthrough was checked on 29 December 2026 against `main` at [`77e48fe`](https://github.com/LLazyEmail/markdown-to-email/commit/77e48fe80c4958ef9eab331e3cc8303192f659da). The public repository is unchanged since 2023 and is not archived. Its code was the starting point for at least two packages covered elsewhere in this series: [markdown-regex](./markdown-regex.md), whose README lists markdown-to-email under "Used by", and [markup-generator](./markup-generator.md), whose `legacy-notes.md` preserves helpers and a sample HackerNoon issue that came from this world.

## What it is

The README's description is short: "This simple and light tool generates email template from markdown. The command is `npm run dev:parseFull`. The path to markdown file must be `./source/source.md`, and output directory is `generated/newEmail.html`."

The package is `@lazyemail/markdown-to-email`, version 3.0.2, published to npm on 14 February 2023. It is still the latest version there. An older project note, `description.md`, explains the business need: the newsletter was a small source of company income, went out about twice a week, and the email service of the time did not produce the layout the team wanted. Editors had been copying generated middle sections into full email templates by hand.

`package.json` defines 18 scripts. The published entry point, `dist/index.js`, is built from `src/index.js`, which exports four generators:

```js
export {
  generateHtmlFullTemplateHackernoon,
  generateReactFullTemplateHackernoon,
  generateHtmlFullTemplateRecipes,
  generateFrontHackernoon,
};
```

Two templates exist: the HackerNoon newsletter, with HTML, React and front-matter variants, and a "Recipes" template for the No More To-Go weekly menu email (called "nmtg" in issue titles). markup-generator's legacy notes describe the sample input that went with that template: a weekly-menu email whose YAML front matter holds a `recipes:` list with a title, subtitle, image and link for each day. The same notes call that list "a nice generic 'card list' model for templates", which is how an idea from this repository found its way into a newer one.

## The Markdown dialect

The tool does not accept arbitrary Markdown. It accepts a dialect designed for one newsletter, and the README documents each tag:

| Syntax | Meaning |
|---|---|
| `#!` | Subject, shown in the email preview |
| `#~` | Preview text |
| `#` | Title at the top of the body |
| `##` | Subtitle |
| `~[content][href][src]` | Sponsorship block |
| `![src][href][alt text]` | Image or GIF, with a link |
| `[content](href)` | Link |
| empty line | Line break |
| `[separator]` | Separator |

Two of these are worth a closer look.

The **sponsorship** tag carries three values in square brackets: the text, the link and the image. The README is strict: "all other attributes should be not empty, or this will cause errors." It also has a surprising rule: "Where ever you place sponsorship block, it will be concatenated and parsed at the top and bottom of email body." The current code does not duplicate a single sponsor block, though. `_sponsorship` in `src/callbacks/html/methods/advanced/sponsor.js` replaces each block in place. A test render with one sponsor tag produced one sponsor block, and the committed sample newsletter writes the same sponsor tag twice, once near the top and once near the bottom.

The **image** tag is not standard Markdown either. `![src][href][alt text]` puts the source first and adds a link target, because in a newsletter almost every image is clickable. In the code, that custom form is called a *meme* and is matched by `REGEXP_MEM` in `src/constants/customTags.js`. `src/constants/regexp/tags.js` separately defines `REGEXP_IMAGE` for the standard form `![alt](src)`. The committed `source/source.md` uses both.

The README lists `#!` for the subject, but I found no dedicated subject pattern among the active custom tags. Also, the separator is only recognized when it sits on its own line between two line endings.

## Architecture

The code is plain JavaScript, built with Rollup and Babel, tested with Jest, and linted with ESLint using the Airbnb base config. The repository tracks 238 files. Of these, 94 are under `src/`, totaling 3,588 lines, and 80 are under the root `tests/` directory. The `src/` folder has a clear shape:

```text
src/
  constants/          custom newsletter tags (customTags.js)
  constants/regexp/   the general regular expressions (tags.js, list.js)
  callbacks/html/     one replacer function per element (strong, italic, link, lists, header, ...)
  callbacksReact/     the same for React output
  domain/             parse(), state, replace-markdown, replace-wrapper3.0, content-source, deliver
  templates/          HackernoonTemplate (html, react, front) and RecipesTemplate
```

The layout HTML itself lives in separate npm packages that the project depends on: `atherdon-newsletter-js-layouts-body`, `atherdon-newsletter-js-layouts-typography`, `atherdon-newsletter-react-layouts-typography`, `atherdon-old-newsletter-js-outertemplate` and `nmtg-template-mailerlite-typography`. markdown-to-email decides *what* each line of Markdown is. Those packages decide *what HTML* it becomes.

Besides these five, the 10 runtime dependencies in `package.json` are `chalk`, `cross-env`, `lodash`, `path-exists` and `write`. There are 24 development dependencies, including Rollup 2.75.6, Jest 27.5.1, ESLint 8.20.0 and `markup-generator` `^2.7.0`, which the command-line entry point uses to read and write files. A nested package, `package/newsletter-constants` (`atherdon-newsletter-constants` 1.1.0), is an early attempt at separating code; its description says exactly that, and it depends on `markdown-regex` `^1.0.1`.

The README's "Work principles" section describes the flow: "The parser reads source file from `source/source.md` and based on opening tag renders goes in `layouts` folder and chooses relevant typography or section (sponsorship) element." The `layouts` folder no longer exists in this repository; the layouts now come from the npm packages above.

```text
source/source.md ──> content-source ──> start.js (PARSE mode)
                                             │
                                             v
                     parse() ──> state object ──> Replace.configure()
                                                        │
                              preview ─> typography ─> template ─> miscellaneous
                                                        │
                              each pass: regex + callback ──> layout package
                                                        │
                                                        v
                     verification() ──> outer template ──> deliver() ──> generated/
```

## How it works, step by step

### Step 1: regular expressions, one per element

`src/constants/regexp/tags.js` defines the patterns. A few of them:

```js
const REGEXP_IMAGE = /!\[([^\[]+)\]\(([^\)]+)\)/g;
const REGEXP_LINK = /\[([^\[]+)\]\(([^\)]+)\)/g;
const REGEXP_STRONG = /(\*\*|__)(.*?)(\*?)\1/g;
const REGEXP_DEL = /\~\~(.*?)\~\~/g;
const REGEXP_CODE = /`(.*?)`/g;
const REGEXP_HR = new RegExp(`${newLine}-{5,}`, 'g');
const REGEXP_BR = new RegExp(`((${newLine}){2,})`, 'g');
```

There is one detail at the top of the file that many Markdown parsers get wrong: line endings.

```js
const platform = os.platform();
const newLine = platform === 'win32' ? '\r\n' : '\n';
```

Patterns that depend on line starts, such as headers, paragraphs and breaks, are built from `newLine`, so the parser expects the line ending of the operating system it runs on. The trade-off is that a file with Unix line endings, processed on Windows, would not match. The comments around these patterns show how hard they were to get right: "TODO: make all regex to feel similar" and "prev regEx not working well, as it's eating preview text".

### Step 2: a state object

`parse()` in `src/domain/parse.js` is about 15 lines. It creates a state object, lets a configuration function run the replacements on it, and checks for errors:

```js
function parse(markdown, configureReplacer, config, data = false) {
  // passing content into the state,
  // so we can do our updates step by step and track any errors
  const dataX = data || false;
  const state = stateInit(markdown, config, dataX);

  configureReplacer(state);

  // i'm adding it only because error warning didnt return red stuff
  state.innerCheckErrors();

  return state;
}
```

The state holds the content being transformed, optional data, counters for warnings (`images: 0`) and flags for required sections (`previewText`, `sponsorshipTop`, `sponsorshipBottom`). It is created in `src/domain/state/index.js`, where a comment sums up the code's honesty: `// TODO convert into singleton`.

### Step 3: replace, element by element

The core of the engine is `replaceMarkdown` in `src/domain/replace-markdown/html/replace-md.js`. It looks up an element by name in a configuration map, takes its regular expression and replacer function, and runs `String.prototype.replace` on the whole document:

```js
const _replacer = singleElement.replacer.bind(this);
this.content = this.content.replace(singleElement.constant, _replacer);
```

The replacer is bound to the state, so it can read data and set error flags. For example, the sponsorship replacer splits `~[content][href][src]` into its three parts, and sets the flags: the first sponsor block sets `sponsorshipTop`, and a later one sets `sponsorshipBottom`. Despite the name `errors`, a value of `true` means the section was found.

The map for the HackerNoon HTML template is in `src/templates/HackernoonTemplate/html/components/configurationMap.js`. Each entry is built by `objectBuilder()` from `src/domain/objectBuilder.js`, which stores a pattern, a replacer and an optional layout component, and throws if the pattern or replacer is missing. The `commonReplace()` function in `src/domain/replace-wrapper3.0/commonReplace.js` then takes the parameters collected by a callback and passes them to that layout component.

The order of replacements is fixed in a `Replace` class for each template. In `src/templates/HackernoonTemplate/html/components/Replace.class.js`:

```js
configure(state) {
  this.replaceMDBinded = replaceMarkdown.bind(state);

  // TODO crashed when here in FULL mode, needs to be fixed
  this.previewText();

  // Replacer.comments();
  this.typography();
  this.template();
  this.miscellaneous();
}
```

Typography handles emphasis, headers, images, links, lists and paragraphs; `template()` runs another header pass; and `miscellaneous()` handles line breaks, sponsorship, memes and separators. Order matters, because each pass works on the output of the previous one. For example, images are processed before links, so the standard image syntax is consumed before the link pattern can match the bracketed part inside it. Custom linked images are processed later, in `miscellaneous()`. The comment-removal pass is commented out, so an HTML comment at the start of the source is not removed by this class.

### Step 4: wrap it in the outer template

`generateHtmlFullTemplateHackernoon(markdown, data)` runs the parse, calls `verification()`, and passes the content to `TObject.printTemplate(content)` from the outer template package. The result is a complete HTML email.

The other three generators reuse the same `parse()` function but finish differently:

- `generateFrontHackernoon()` in `src/templates/HackernoonTemplate/front/generateFront.js` takes an object with `frontMatter` and `markdown`, parses the Markdown with the HackerNoon HTML configuration, and calls `TObject.printTemplateData({ string, data })`. The sample `source/front-matter/03-hackernoon-source.md` puts `preview`, `title`, `ads` and `images` at the top of the file.
- `generateReactFullTemplateHackernoon()` uses `src/callbacksReact/` and returns a string containing a React component. Only a subset of its passes is active: strong, italic, header, image, link, quotes, code and paragraph. Its lists, blockquotes, line breaks, sponsorship and separator passes are commented out or never called.
- `generateHtmlFullTemplateRecipes()` uses its own configuration and wraps the result in a plain `<html>...</html>` fragment.

### Step 5: warn the human

The last step is the one the hook was about. The intended behavior is that if a required section is missing, the CLI prints an error per section, and if there are images, it prints a warning. The wording survives in markup-generator's legacy notes: `WARNING source.md has <n> <element>. Replace it with memes`, and `ERROR source.md doesn't have <section>` followed by `The full template has not been parsed!` in bold red.

Current `main` does not deliver those messages as intended. In `src/domain/helper-methods/index.js`, `checkWarnings()` ignores its argument and iterates over a placeholder object, `{ a: 1, b: 2 }`. Every render therefore prints:

```text
WARNING source.md has a 1. Replace it with memes
WARNING source.md has b 2. Replace it with memes
```

In `src/domain/helper-methods/cli.js`, `printMessage()` expects a single object, `{ message, type }`, and returns without printing if `message` is missing. `checkErrors()` calls `printMessage(message, 'red')` and `printMessage(message, 'red2')`, passing two separate arguments, so none of its error messages appear. The preview-text callback in `src/callbacks/html/methods/advanced/preview.js` also has its line setting `this.errors.previewText = true` commented out. None of these checks stops generation; the function still returns HTML.

`checkHtml()` starts at a marker in the generated content and appends up to 5,000 characters to see whether it finds a table element. Its own calls to `printMessage()` use the same incorrect two-argument form. A separate check that would warn when an email exceeds 100 KB is commented out in `src/domain/write/index.js`. The full sample render produced 116,063 bytes.

### Step 6: write the file

The command-line entry point is `start.js`. It reads every input through `src/domain/content-source/index.js`, which calls `readSourceFile()` and `readFrontMatter()` from `markup-generator` as soon as the module loads. The HTML, recipes and front-matter modes then call `deliver()` in `src/domain/deliver/deliver.js`:

```js
export const deliver = (template, name, message) => {
  const fileName = generateTemplateName(name, 'html');
  writeHTML(fileName, template, 'generated', ''); // writeHTML(fileName, template);
  printMessage({ message, type: 'green2' });
};
```

`generateTemplateName()` appends the current timestamp, so each run creates a new file. My run wrote a file of the form `generated/hackernoon-full-template-<timestamp>.html`. The README still says the output is `generated/newEmail.html`. The React mode writes its `.js` file directly in `start.js`, with a comment asking to move those lines into `deliver()`.

## Real examples from the history

### A volunteer project

The commit count by year tells the story: 402 commits in 2020, 1,211 in 2021, 466 in 2022 and 54 in 2023. The authors listed in `package.json` are "atherdon, vadim9999, hirdbluebird".

Among the 177 merged pull requests not opened by Renovate, the most active authors were coder-do (93), vadim9999 (29), atherdon (20) and master-bogdan (15), followed by Oleh8978, PeGrina, dikushan00, kolserdav and others. Several PR titles are in Russian or Ukrainian, such as #199 "Первые изменения в тестах" ("First changes in the tests") and #218, about the third batch of unnecessary files removed from the frontend. This was a team learning together, and the PR list reads like it: "react tests finally fixed" (#513), "no adv parse script" (#530), "http replaced with https" (#424).

### Front matter, carefully

The last substantial PR, [#1537](https://github.com/LLazyEmail/markdown-to-email/pull/1537) "1525 preparation for front matter integration", was merged on 13 March 2023. Its description, translated from Russian, explains the approach: while stuck on the nmtg template, the author checked how realistic it would be to add front matter to the "2-3 templates that can work with the generator". The work was not finished, but the PR made preparatory changes, and "I created a separate file for generating the template with frontmatter, so as not to break the current work of our module." That file is `src/templates/HackernoonTemplate/front`, which is why the package exports a separate `generateFrontHackernoon`. Follow-up issues, such as #1541 "2nd step in integrating front-matter logic", are still open.

### Tests made of real newsletters

The test fixtures are real content. The line-break test in `tests/typography/br/content.md` contains actual sponsor copy, including the note "They want to change this AD Copy to: Black Friday ONLY!", and a link to a TechRepublic article. Testing a newsletter generator with last week's newsletter catches the problems that matter, because those are the inputs it will see.

The neighboring test file shows a limitation of that historical suite. `tests/typography/br/index.test.js` writes the parsed content to a file and then asserts only `expect(1).toBe(1)`. That file also imports `atherdon-callbacks` and `@domain/testing`, paths left over from earlier refactorings.

### The README's own history lesson

Near the end, the README tells how the project got here, in a numbered list. It starts with Gist links found while searching for Markdown parsers, then: "then I tried to google our repository and find out the latest version of this module - https://github.com/showdownjs/showdown", "then I find out that all template engines still sucks and decide to migrate 'frontend' part to react", and "i'm exploring the best known to me tools for markdown: remark and rehype." Above it is the most honest sentence in the repository: "We tried to create our own wheel, then we failed."

## Design decisions and trade-offs

**A custom dialect over standard Markdown.** Tags like `#!`, `#~` and `~[...][...][...]` map one-to-one to parts of one newsletter, so the editor writes exactly what the email needs. The cost is that the files are not portable, and every new template needs new tags.

**Regex replacement over a parser.** `String.replace` with a callback per element is easy to understand and to extend: add a pattern, add a replacer, add a line to `configure`. The cost is that every pass sees the output of earlier passes, so ordering bugs and patterns that "eat" each other are common. The TODO comments are a record of those bugs. Later work in the organization took both lessons: markdown-regex packaged the patterns with tests, and the README points at remark and rehype for real parsing.

**Layouts in separate packages.** The HTML for each element lives in its own npm package, so a designer could change typography without touching the parser. The cost is five extra dependencies to version together.

**Warnings for humans.** The state's error flags and image counters were meant to stop a person from sending a broken issue. That is the feature that justified the project.

**Mutable shared state.** Binding replacers to one state object makes it easy to share data and flags. It also makes the order of calls invisible, which is why the code has comments like "TODO crashed when here in FULL mode, needs to be fixed".

## An honest bug, as a lesson

The `Replace` class decides whether to render the sponsorship block with this condition:

```js
if (!process.env.PARSE === 'noAdv' || process.env.PARSE === 'full') {
  this.sponsorship();
}
```

The intent is "if this is not the no-ads mode, or it is the full mode". But `!` binds tighter than `===`, so `!process.env.PARSE === 'noAdv'` compares a boolean with a string and is always `false`. The condition reduces to `process.env.PARSE === 'full'`. It happens to work for the full build, which is the main use. It would not render sponsors for any other mode, regardless of the name. This includes a direct library call with `PARSE` unset. In that case, my render still returned HTML, but left both sponsor tags as raw text, and the output was 10,034 characters shorter. `start.js` defaults an unset `PARSE` to `full`, but it does not write that default back into the environment, so the same discrepancy affects a development run without `PARSE`. It is a small, very common JavaScript mistake, and the tooling story is instructive. For the first version of this article in November 2026, we ran the line through ESLint 9 with `no-unsafe-negation` and `no-constant-binary-expression` enabled, and neither rule reported it. The TypeScript compiler, given the same line, rejects it immediately:

```text
error TS2367: This comparison appears to be unintentional because the types 'boolean' and 'string' have no overlap.
```

That is one concrete argument for the move to TypeScript that the newer LLazyEmail packages made.

The bug is still present on `main`. It is tracked in [#1586](https://github.com/LLazyEmail/markdown-to-email/issues/1586), and the open pull request [#1585](https://github.com/LLazyEmail/markdown-to-email/pull/1585) proposes moving the decision into a `shouldRenderSponsorship()` helper with its own tests.

## What a fresh build shows

I installed the dependencies without running install scripts and checked the repository on Node.js 24.24.0. There is no root lockfile, because `.gitignore` excludes `package-lock.json` and `yarn.lock`, so a fresh install resolves the declared version ranges again. This time `nmtg-template-mailerlite-typography` resolved to 3.10.0 and `markup-generator` to 2.7.0.

`npm run build` succeeded and produced a CommonJS bundle. Rollup warned that `subheading` is not exported by the nmtg typography package. That warning has a direct consequence: calling the recipes generator on `source/recipes/source-nmtg.md` threw `TypeError: component is not a function` when it reached a subtitle. The HackerNoon HTML, React and front-matter generators all returned output for their sample inputs.

| Command or mode | Result on Node.js 24.24.0 |
|---|---|
| `npm run build` | Succeeded, with the missing `subheading` export warning |
| `npm run dev:parseFull` | Wrote the full HackerNoon HTML to `generated/`, then kept watching until I stopped it |
| `npm run prod:parseFull` | Built successfully, then failed because it runs `./dist/bundle`, while Rollup writes `dist/index.js` |
| `npm test` and `npm run test:react` | Failed before Jest started |
| `npm run lint` | Failed at startup with a module-loading `SyntaxError` |

`prod:parseReactFull` uses the same nonexistent `./dist/bundle` path. Local linting crashed while loading a newly resolved transitive dependency. This also affects the pre-commit hook in `.husky/pre-commit`, which runs the linter on staged files under `src/`.

## Tests and continuous integration

The root `tests/` directory contains 38 Jest test files: 7 in `custom`, 5 in `methods`, 20 in `replacerMD-move-to-domain`, 4 in `typography`, and 2 at the top level. They contain 52 active `it()` or `test()` declarations. The same files contain 34 active occurrences of the trivial assertion `expect(1).toBe(1)`.

None of those tests runs through the default command. `npm test` first runs `checkFolders`, then `jest ./src/tests`, and `jest.config.js` only matches `<rootDir>/src/tests/**/**/*.test.js`. The tests were moved out of `src/tests` in commit [`c8d51a51`](https://github.com/LLazyEmail/markdown-to-email/commit/c8d51a51) on 12 October 2021. `test:react` points to another missing directory, `src/parserMDReact/tests`.

On Node.js 24, `checkFolders.js` fails with `ERR_UNSUPPORTED_DIR_IMPORT` because it loads `src/helper`, which uses an extensionless directory import of `../domain/write`. Running Jest directly against `src/tests` found no tests. Overriding Jest's match pattern to collect the 38 files in `tests/` made all 38 suites fail before any test ran, because `babel.config.json` ignores `tests`. [#1587](https://github.com/LLazyEmail/markdown-to-email/issues/1587) records the same problem and the options for repairing it.

There are three workflows in `.github/workflows/`, and each is self-contained:

- `codeql-analysis.yml` analyzes JavaScript on pushes to `main`, on pull requests to `main`, and every Wednesday at 13:29 UTC.
- `eslint.yml` runs on the same events and every Wednesday at 08:27 UTC. It installs ESLint 8.10.0 and a SARIF formatter, rather than the project's own dependencies, and the lint step has `continue-on-error: true`.
- `todo.yml` runs `alstr/todo-to-issue-action` on Node.js 14.x for the same push and pull request events.

Unlike the organization's newer repositories, this one calls neither the shared `LLazyEmail/pr-rebase` auto-rebase workflow nor any `LLazyEmail/documentation-actions` workflow. None of its workflows runs the build or the Jest tests.

All three workflows are still enabled. The latest scheduled CodeQL and ESLint runs, on 23 December 2026, both finished with success. The ESLint log tells a different story: the ESLint command exited with code 1, the step continued because of `continue-on-error`, and the following step uploaded the SARIF report. That log also warns that the deprecated v3 and v2 actions are being forced onto Node.js 24. A green badge here therefore does not mean that the generator was built, tested, or linted cleanly.

## How to use it or contribute

The repository is no longer under active development on `main`. Its last merge was in March 2023, and its workflows still run on a weekly schedule. There are 168 open issues and 4 open pull requests. To try the part that still works:

```bash
git clone https://github.com/LLazyEmail/markdown-to-email
cd markdown-to-email
npm install --ignore-scripts
# put your Markdown in source/source.md
npm run dev:parseFull        # writes generated/hackernoon-full-template-<timestamp>.html
```

The development commands stay in watch mode until stopped with Ctrl+C. Other modes are `dev:parseReactFull` for React output, `dev:parseFrontHN` for front matter, and `dev:parseFullRecipes`, which fails on the committed sample as described above. For programmatic use, run `npm run build`, load `dist/index.js`, and set `PARSE=full` before calling the HackerNoon HTML generator if you want sponsor blocks rendered.

In VS Code, the README suggests the "Run and Debug" tab with "Launch via NPM parseFull" to step through a parse. That configuration is in `.vscode/launch.json`.

For new projects, the organization's current stack is a better starting point: [markdown-regex](./markdown-regex.md) for the patterns, [render-template](./render-template.md) and [template-runtime-display](./template-runtime-display.md) for named parts, and [generate-template](./generate-template.md) with [markup-generator](./markup-generator.md) for writing files. The markdown-to-email README itself also points readers to [pixel-email-cli](https://github.com/LLazyEmail/pixel-email-cli).

## Lessons learned

1. **Automate the step where people make mistakes under pressure.** The generator was justified by screenshots of real errors, not by elegance.
2. **A dialect for one product is fine if you document every tag.** The README's syntax section is what made the tool usable by non-developers.
3. **Test with real content.** Last week's newsletter is a better fixture than a synthetic one.
4. **Regex pipelines need fixed order and tests per element.** The per-element test folders exist because passes interfered with each other.
5. **Keep experiments separate.** Putting front matter in its own generator avoided breaking the working one.
6. **Write down why you stopped.** "We tried to create our own wheel, then we failed" turned into packages that each solve one part better.
7. **Let a type checker read your conditions.** `!a === b` is almost never what you mean, and TypeScript says so where our ESLint setup did not.

## What's next

The older open issues show what was planned when work paused: finishing front-matter integration (#1541), moving the React template out (#1542), and integrating the updated nmtg typography (#1535). Two newer issues, #1586 and #1587, were opened in November 2026.

All four open pull requests target `main`:

| Pull request | Change |
|---|---|
| [#1582](https://github.com/LLazyEmail/markdown-to-email/pull/1582) | Upgrade `markup-generator` to version 4 |
| [#1583](https://github.com/LLazyEmail/markdown-to-email/pull/1583) | Draft upgrade to `markup-generator` `^4.1.0`, intended to supersede #1582 |
| [#1584](https://github.com/LLazyEmail/markdown-to-email/pull/1584) | Upgrade `markdown-regex` in the nested `package/newsletter-constants` package |
| [#1585](https://github.com/LLazyEmail/markdown-to-email/pull/1585) | Fix the sponsorship condition and adjust the test setup |

Reviving the repository would also mean restoring the warning and error messages, deciding what to do with the recipes template, fixing or removing the production scripts, and committing a lockfile. The documentation needs a pass too: the README describes the old output filename and `layouts` folder, `CHANGELOG.md` is empty, and `package.json` declares ISC while the `LICENSE` file is GPL-3.0. There is no `AGENTS.md` for coding agents.

Whether that happens here or in the newer packages, the repository already did its job. It proved that a newsletter could be written in Markdown and generated by a tool, and the pieces it taught the team to build now live in their own, smaller repositories.
