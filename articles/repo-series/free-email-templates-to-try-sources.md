# Sources: free-email-templates-to-try article

All facts in [`free-email-templates-to-try.md`](./free-email-templates-to-try.md) come from these files, PRs, issues, runs and local commands. Measured on 29 December 2026 (Kyiv time) at `main` = `9bdcc0b` (`9bdcc0b2699fa1dee15638c384b6a639ab34c6c1`).

## Repository and site

- Repo: https://github.com/LLazyEmail/free-email-templates-to-try (public, MIT, default branch `main`)
- Live site: https://llazyemail.github.io/free-email-templates-to-try/ (GitHub Pages, `build_type: workflow`)
- HTTP 200 on 29 December 2026 for `/`, `/catalog/billing`, `/templates/09%20Billing/amazon.html`, `/templates/01%20Food%20%26%20Recipes/food/index.html` and `/templates/images/food1.png`
- Commits on `main`: 65 (`git rev-list --count HEAD`); per year (`git log --format=%ad --date=short | cut -c1-4 | sort | uniq -c`): 44 in 2021, 13 in 2022, 3 in 2023, 5 in 2026
- Authors (`git shortlog -sn HEAD`): Arthur Tkachenko 62, copilot-swe-agent[bot] 2, petroved 1
- First commits: `4a441fd` "Initial commit", `b5ed493` "Update README.md", `6f5be90` "updating code" (31 August 2021)
- Renames on 28 September 2021: `25f11f2` stripe, `2c23ef4` thread, `b0be3b6` waffle-day, `3128396` molekule, `8278093` google, `4812998` amazon, `441de18` remarkable, `032a7da` grammarly-blackfriday
- Screenshots: `8335cc0` "importing images" (1 December 2021)
- Last uploads of the early era: `cdfc04c`, `9c20d9b`, `56a9a70` (11 March 2023)
- Tracked files: 198 (`git ls-files | wc -l`); 45 `html`, 25 `zip` by extension

## Files quoted or described

- README (credit note, sources, screenshots, HackerNoon articles, "Documentation site"): https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/README.md
- LICENSE (MIT, 2021 LLazyEmail): https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/LICENSE
- package.json (scripts, `prestart`/`prebuild`, Node `>=20`, Docusaurus `^3.10.2`): https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/package.json
- Catalog script (`SKIP_ROOT`, `SKIP_ANYWHERE`, copy, `src`/`dist` rule, categories, names, encoding, tables): https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/scripts/build-catalog.mjs (5,186 bytes)
- Docusaurus config (`baseUrl`, `routeBasePath: '/'`, `onBrokenLinks: 'throw'`): https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/docusaurus.config.js
- Sidebar: https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/sidebars.js
- Home page: https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/docs/intro.md
- Styles: https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/src/css/custom.css
- .gitignore (generated `docs/catalog/` and `static/templates/`): https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/.gitignore
- Deploy workflow: https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/.github/workflows/deploy.yml
- PR test workflow: https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/.github/workflows/test-deploy.yml
- Screenshots folder (13 files): https://github.com/LLazyEmail/free-email-templates-to-try/tree/main/images
- CodePen export readme and licence: https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/get-early-access-to-mulan/README.markdown, https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/get-early-access-to-mulan/license.txt
- Food folder with local images (14 files in `images/`): https://github.com/LLazyEmail/free-email-templates-to-try/tree/main/01%20Food%20%26%20Recipes/food
- Saved-page export: https://github.com/LLazyEmail/free-email-templates-to-try/tree/main/01%20Food%20%26%20Recipes/nmgt
- dispatch readme: https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/dispatch/readme.md
- responsive-email copy: https://github.com/LLazyEmail/free-email-templates-to-try/tree/main/responsive-email-master
- Uber readme and duplicate: https://github.com/LLazyEmail/free-email-templates-to-try/tree/main/02%20Startups/uber (`cmp` shows `index.html` and `codepen/index.html` identical)
- `linkedin.txt` (XHTML doctype, 103,309 bytes): https://github.com/LLazyEmail/free-email-templates-to-try/blob/main/07%20Unfiltered/linkedin.txt
- Committed `__MACOSX` files (15): https://github.com/LLazyEmail/free-email-templates-to-try/tree/main/08%20Ecommerce/ecommerce-html-template/__MACOSX
- `placehold.co` in `08 Ecommerce/email-template-mailchimp.html` (5) and leftover `placehold.it` in `remarkable.html` (1): `git grep -c`

## Local commands and results

- `npm ci && npm run catalog` prints `Catalog: 64 templates in 8 categories -> docs/catalog/`
- Generated pages: `billing.md` 5, `ecommerce.md` 5, `food-and-recipes.md` 6, `lifestyle.md` 1, `miscellaneous.md` 25, `startups.md` 6, `unfiltered.md` 15, `vouchful.md` 1 (plus `_category_.json`)
- `npm run build` succeeds; `build/` contains 54 HTML files
- Cataloged HTML templates: 39; zip templates: 25
- Cataloged HTML over 102 KB (104,448 bytes): `01 Food & Recipes/lavva-recipes/index.html` 160,395; nmgt newsletter 206,193; `02 Startups/canva/index.html` 124,929; `02 Startups/uber/index.html` 119,323; `02 Startups/uber/codepen/index.html` 119,323
- Smallest cataloged HTML: `responsive-email-master/simple.html` 2,679 bytes
- Folders with both `src/index.html` and `dist/index.html`: `click-your-treat-and-earn-3x-points`, `big-news-for-small-business-venmo-business-profiles-are-here`, `welcome-to-taskrabbit2`, `get-early-access-to-mulan`, `happy-birthday-to-youuu`
- Zip contents inspected with `unzip -Z1`: `07 Unfiltered/*.zip` (CodePen layout), root zips (`Template instructions.txt`), `emailoctopus-templates-master.zip`, `jobboards/*.zip`
- `_playing_with_lit` branches (`git ls-remote --heads`): no `gallery-data` branch

## Pull requests

- #2–#8 contributor deletion PRs, closed without merge (August 2022): https://github.com/LLazyEmail/free-email-templates-to-try/pulls?q=is%3Apr+is%3Aclosed
- #10 placehold.it to placehold.co, merged 4 April 2026: https://github.com/LLazyEmail/free-email-templates-to-try/pull/10
- #11 Docusaurus site, merged 27 November 2026 00:51 Kyiv time: https://github.com/LLazyEmail/free-email-templates-to-try/pull/11
- #18 size and clip flag (draft): https://github.com/LLazyEmail/free-email-templates-to-try/pull/18
- #19 README overview and AGENTS.md (draft): https://github.com/LLazyEmail/free-email-templates-to-try/pull/19
- #20 credits and ATTRIBUTION.md (draft): https://github.com/LLazyEmail/free-email-templates-to-try/pull/20
- #21 screenshot thumbnails (draft): https://github.com/LLazyEmail/free-email-templates-to-try/pull/21
- #22 Built with our generator (draft): https://github.com/LLazyEmail/free-email-templates-to-try/pull/22
- #23 next-cycle execution plan (draft), file `docs/plans/next-cycle-execution-plan.md` on `docs/next-cycle-execution-plan`: https://github.com/LLazyEmail/free-email-templates-to-try/pull/23
- #24 shared auto-rebase workflow (draft): https://github.com/LLazyEmail/free-email-templates-to-try/pull/24
- `_playing_with_lit` #220 publish to `gallery-data` (open draft): https://github.com/LLazyEmail/_playing_with_lit/pull/220

## Issues

- #1 launch on producthunt: https://github.com/LLazyEmail/free-email-templates-to-try/issues/1
- #9 jobboards: https://github.com/LLazyEmail/free-email-templates-to-try/issues/9
- #12 size and clip flag: https://github.com/LLazyEmail/free-email-templates-to-try/issues/12
- #13 screenshots: https://github.com/LLazyEmail/free-email-templates-to-try/issues/13
- #14 credits and ATTRIBUTION.md, licence note: https://github.com/LLazyEmail/free-email-templates-to-try/issues/14
- #15 Built with our generator: https://github.com/LLazyEmail/free-email-templates-to-try/issues/15
- #16 README and AGENTS.md: https://github.com/LLazyEmail/free-email-templates-to-try/issues/16
- #17 roadmap, flagship decision of 11 December 2026 and `gallery-data` decision comment: https://github.com/LLazyEmail/free-email-templates-to-try/issues/17

## Runs

- Deploy to GitHub Pages on `main` for `9bdcc0b`, success: https://github.com/LLazyEmail/free-email-templates-to-try/actions/runs/45907427370
- Latest runs on PR branches #18–#24: "Test deployment", all success (`gh run list`)
