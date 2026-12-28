# Sources: "How AssemBLYA works"

Every fact in [assemblya.md](./assemblya.md) comes from these sources. This version was checked on 2026-12-29; the previous version was checked on 2026-11-16.

## Repository

- Repo: https://github.com/atherdon/assemblya (branch `main`; GitHub reports it as public and not a fork)
- Inspected commit: [`c356456d7fec5f8bcc09c98abd79d82458a56a4d`](https://github.com/atherdon/assemblya/commit/c356456d7fec5f8bcc09c98abd79d82458a56a4d), 2026-12-06 13:19 Kyiv time, 582 commits reachable from `main`
- First commit: [`4a4d44f27bcfeb864623d09919a09cf4e237951e`](https://github.com/atherdon/assemblya/commit/4a4d44f27bcfeb864623d09919a09cf4e237951e), 2026-07-11
- Fork used for modernization work: https://github.com/LLazyEmail/assemblya
- Shared CI library: https://github.com/LLazyEmail/documentation-actions. Callers use `@v2`, which resolved to [`788fc9918b5a285df1e71ac93cc9f75e8f703b84`](https://github.com/LLazyEmail/documentation-actions/commit/788fc9918b5a285df1e71ac93cc9f75e8f703b84), the commit of [v2.21.1](https://github.com/LLazyEmail/documentation-actions/releases/tag/v2.21.1).

## Shared workflows verified at `@v2`

- [`.github/workflows/reusable-auto-rebase.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-auto-rebase.yml)
- [`.github/workflows/reusable-npm-check.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-npm-check.yml)
- [`.github/workflows/reusable-pages-deploy.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-pages-deploy.yml)
- [`.github/workflows/reusable-changelog.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-changelog.yml)
- [`.github/workflows/reusable-docs-index.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-docs-index.yml)
- [`.github/workflows/reusable-link-check.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-link-check.yml)
- [`.github/workflows/reusable-markdownlint.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-markdownlint.yml)
- [`.github/workflows/reusable-star-request.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/.github/workflows/reusable-star-request.yml)
- [`actions/docusaurus-build/action.yml`](https://github.com/LLazyEmail/documentation-actions/blob/788fc9918b5a285df1e71ac93cc9f75e8f703b84/actions/docusaurus-build/action.yml)

## Files at the inspected commit

- [`README.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/README.md)
- [`AGENTS.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/AGENTS.md)
- [`CONTRIBUTING.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/CONTRIBUTING.md)
- [`SECURITY.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/SECURITY.md)
- [`CHANGELOG.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/CHANGELOG.md)
- [`package.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/package.json)
- [`package-lock.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/package-lock.json)
- [`.nvmrc`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.nvmrc)
- [`docusaurus.config.js`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docusaurus.config.js)
- [`sidebars.js`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/sidebars.js)
- [`babel.config.js`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/babel.config.js)
- [`tsconfig.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/tsconfig.json)
- [`eslint.config.mjs`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/eslint.config.mjs)
- [`.prettierignore`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.prettierignore)
- [`.prettierrc.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.prettierrc.json)
- [`.markdownlint.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.markdownlint.json)
- [`.lychee.toml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.lychee.toml)
- [`.gitignore`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.gitignore)
- [`renovate.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/renovate.json)
- [`static/llms.txt`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/static/llms.txt)
- [`static/robots.txt`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/static/robots.txt)
- [`fix-uk-roadmap-images.patch`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/fix-uk-roadmap-images.patch)
- [`impart-effort-matrix1.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/impart-effort-matrix1.md)
- [`scripts/check-build-images.mjs`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/scripts/check-build-images.mjs)
- [`scripts/build-image-allowlist.txt`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/scripts/build-image-allowlist.txt)
- [`scripts/check-missing-images.mjs`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/scripts/check-missing-images.mjs)
- [`scripts/check-i18n-sync.mjs`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/scripts/check-i18n-sync.mjs)
- [`scripts/generate-docs-index.mjs`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/scripts/generate-docs-index.mjs)
- [`src/pages/index.tsx`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/pages/index.tsx)
- [`src/pages/faq.tsx`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/pages/faq.tsx)
- [`src/pages/timeline.tsx`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/pages/timeline.tsx)
- [`src/pages/pricing.tsx`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/pages/pricing.tsx)
- [`src/pages/about.tsx`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/pages/about.tsx)
- [`src/data/faq.en.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/faq.en.json)
- [`src/data/faq.uk.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/faq.uk.json)
- [`src/data/faq.fr.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/faq.fr.json)
- [`src/data/team.en.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/team.en.json)
- [`src/data/team.uk.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/team.uk.json)
- [`src/data/team.fr.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/team.fr.json)
- [`src/data/timeline.en.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/timeline.en.json)
- [`src/data/timeline.uk.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/timeline.uk.json)
- [`src/data/timeline.fr.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data/timeline.fr.json)
- [`docs/getting-started/mission.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/getting-started/mission.md)
- [`docs/getting-started/overview.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/getting-started/overview.md)
- [`docs/specifications/roadmap.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/specifications/roadmap.md)
- [`docs/specifications/systems/houdini/readme.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/specifications/systems/houdini/readme.md)
- [`docs/development/competitors/research.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/development/competitors/research.md)
- [`docs/development/competitors/steel-hornets/222/dissasembled.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/development/competitors/steel-hornets/222/dissasembled.md)
- [`docs/development/competitors/steel-hornets/cheap-steal/readme.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/development/competitors/steel-hornets/cheap-steal/readme.md)
- [`docs/development/competitors/nayavu/readme.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/development/competitors/nayavu/readme.md)
- [`docs/development/competitors/rm.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/development/competitors/rm.md)
- [`docs/communication/report.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/communication/report.md)
- [`docs/communication/owl/1.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/communication/owl/1.md)
- [`docs/pages-index.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/pages-index.md)
- [`i18n/fr/docusaurus-plugin-content-docs/current/development/competitors/steel-hornets/readme.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/docusaurus-plugin-content-docs/current/development/competitors/steel-hornets/readme.md)
- [`i18n/fr/docusaurus-plugin-content-docs/current/getting-started/intro.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/docusaurus-plugin-content-docs/current/getting-started/intro.md)
- [`i18n/fr/docusaurus-plugin-content-docs/current/getting-started/mission.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/docusaurus-plugin-content-docs/current/getting-started/mission.md)
- [`i18n/fr/docusaurus-plugin-content-docs/current/getting-started/overview.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/docusaurus-plugin-content-docs/current/getting-started/overview.md)
- [`i18n/fr/docusaurus-plugin-content-docs/current/specifications/3d/readme.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/docusaurus-plugin-content-docs/current/specifications/3d/readme.md)
- [`i18n/fr/docusaurus-plugin-content-docs/current/specifications/roadmap.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/docusaurus-plugin-content-docs/current/specifications/roadmap.md)
- [`i18n/fr/docusaurus-plugin-content-docs/current/specifications/systems/vampire-style/readme.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/docusaurus-plugin-content-docs/current/specifications/systems/vampire-style/readme.md)
- [`i18n/fr/docusaurus-plugin-content-docs/current/user-guide/orders/readme.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/docusaurus-plugin-content-docs/current/user-guide/orders/readme.md)
- [`i18n/uk/docusaurus-plugin-content-docs/current/specifications/roadmap.md`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/uk/docusaurus-plugin-content-docs/current/specifications/roadmap.md)
- [`i18n/uk/code.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/uk/code.json)
- [`i18n/fr/code.json`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr/code.json)
- [`.github/CODEOWNERS`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/CODEOWNERS)
- [`.github/workflows/auto-rebase-prs.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/auto-rebase-prs.yml)
- [`.github/workflows/changelog.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/changelog.yml)
- [`.github/workflows/check-build-images.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/check-build-images.yml)
- [`.github/workflows/deploy.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/deploy.yml)
- [`.github/workflows/docs-index.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/docs-index.yml)
- [`.github/workflows/find-missing-images.sh`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/find-missing-images.sh)
- [`.github/workflows/format-check.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/format-check.yml)
- [`.github/workflows/i18n-check.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/i18n-check.yml)
- [`.github/workflows/link-check.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/link-check.yml)
- [`.github/workflows/markdown-lint.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/markdown-lint.yml)
- [`.github/workflows/missing-images.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/missing-images.yml)
- [`.github/workflows/star-request.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/star-request.yml)
- [`.github/workflows/test-deploy.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/test-deploy.yml)
- [`.github/workflows/typecheck.yml`](https://github.com/atherdon/assemblya/blob/c356456d7fec5f8bcc09c98abd79d82458a56a4d/.github/workflows/typecheck.yml)

## Directories inventoried

- [`docs/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs)
- [`docs/getting-started/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/getting-started)
- [`docs/specifications/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/specifications)
- [`docs/user-guide/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/user-guide)
- [`docs/development/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/development)
- [`docs/communication/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/docs/communication)
- [`i18n/uk/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/uk)
- [`i18n/fr/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/i18n/fr)
- [`src/pages/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/pages)
- [`src/data/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/src/data)
- [`static/img/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/static/img)
- [`junk/`](https://github.com/atherdon/assemblya/tree/c356456d7fec5f8bcc09c98abd79d82458a56a4d/junk)

## Commands run

In a fresh checkout of `atherdon/assemblya` at the commit above:

```bash
gh repo clone atherdon/assemblya /tmp/asm-inspect -- --branch main
gh repo clone LLazyEmail/content-marketing /tmp/cm-refresh-asm

git rev-parse HEAD
git rev-list --count HEAD
git rev-list --first-parent --count HEAD
git rev-list --merges --count HEAD
git log --oneline -25
git log -1 --format='%H %cI %s'
git log --reverse --format='%H %cI %s'
git log --format=%cd --date=iso
git log --format=%an
git -c core.quotepath=false ls-files

# Dependency installation and checks used a separate Node.js 26.14.0 download
# from nodejs.org, verified against its SHASUMS256.txt.
npm ci --ignore-scripts --no-audit --no-fund
npm run build
node scripts/check-build-images.mjs --build-dir build --base-url /assemblya/ --allowlist scripts/build-image-allowlist.txt
npm run typecheck
npm run format:check
npm run lint
npm run check:i18n
npm run check:images
npm run generate:docs-index
git status --short

git apply --check --reverse fix-uk-roadmap-images.patch
git -c core.quotepath=false ls-files -z | xargs -0 grep -Il '^version https://git-lfs.github.com/spec/' --
wc -l .github/workflows/* scripts/*
cat .github/workflows/*.yml | wc -l
```

All npm checks exited 0. The build produced 135 HTML files (45 per locale). The post-build image check reported 908 image references checked, 24 external references skipped, 31 allowlist entries, 57 allowlisted hits, and 0 failures. `check:i18n` reported 0 differences between English and Ukrainian paths; `check:images` reported 24 missing references and 1 hidden missing reference. Regenerating the docs index left the working tree unchanged.

Additional Python 3 and `rg` reads counted files and bytes by directory, read locked versions from `package-lock.json`, compared English, Ukrainian, and French file sets and contents, compared media with SHA-256, read `src/data/*.json`, and compared `sidebars.js` entries with `docs/`. The nested-path behavior of the translation check was reproduced by running `node /tmp/asm-inspect/scripts/check-i18n-sync.mjs --strict` in a temporary directory containing only `docs/guide/a.md` and `i18n/uk/docusaurus-plugin-content-docs/current/other/a.md`.

GitHub data:

```bash
gh repo view atherdon/assemblya --json nameWithOwner,isFork,parent,defaultBranchRef,isPrivate,homepageUrl
gh pr list -R atherdon/assemblya --state all --limit 300 --json number,title,state,isDraft,author,createdAt,mergedAt,url
gh pr list -R atherdon/assemblya --state open --limit 50 --json number,mergeable,mergeStateStatus,statusCheckRollup
gh pr view <number> -R atherdon/assemblya --json title,body,files
gh issue list -R atherdon/assemblya --state all --limit 300 --json number,title,state,author,labels,url
gh run list -R atherdon/assemblya --branch main --limit 30
gh run list -R atherdon/assemblya --branch main --event push --limit 20
gh api repos/atherdon/assemblya/commits/c356456d7fec5f8bcc09c98abd79d82458a56a4d/check-runs --paginate
gh api repos/atherdon/assemblya/compare/main...LLazyEmail:assemblya:main
gh api repos/LLazyEmail/assemblya
gh api repos/LLazyEmail/documentation-actions/git/ref/tags/v2
gh api repos/LLazyEmail/documentation-actions/git/ref/tags/v2.21.1
gh api repos/LLazyEmail/documentation-actions/releases/latest
gh api repos/LLazyEmail/documentation-actions/commits/v2
gh api "repos/LLazyEmail/documentation-actions/contents/<shared-workflow-path>?ref=v2"

# In LLazyEmail/content-marketing
gh pr list -R LLazyEmail/content-marketing --state open --limit 100 --json number,title,headRefName,files
node --test scripts/test/*.test.mjs
node scripts/check-markdown-links.mjs --strict --check-anchors
```

## Pull requests cited

- [#2](https://github.com/atherdon/assemblya/pull/2) Install Docusaurus and make the docs site buildable — merged
- [#3](https://github.com/atherdon/assemblya/pull/3) Add GitHub Actions workflow for GitHub Pages deploy — merged (retained from the previous version)
- [#11](https://github.com/atherdon/assemblya/pull/11) Enable local documentation search — merged
- [#12](https://github.com/atherdon/assemblya/pull/12) Add top-nav links and baseline SEO metadata — merged (retained from the previous version)
- [#14](https://github.com/atherdon/assemblya/pull/14) Add Font Awesome icons to navbar and footer — merged
- [#21](https://github.com/atherdon/assemblya/pull/21) Redesign homepage with Eightshift-inspired marketing layout — merged
- [#23](https://github.com/atherdon/assemblya/pull/23) Reorganize docs into topic hierarchy with explicit sidebar — merged
- [#27](https://github.com/atherdon/assemblya/pull/27) Add Docusaurus i18n for English and Ukrainian — merged
- [#32](https://github.com/atherdon/assemblya/pull/32) Add standalone pricing page with three plans — merged
- [#33](https://github.com/atherdon/assemblya/pull/33) Add FAQ page with EN/UK JSON Q&A arrays — merged
- [#35](https://github.com/atherdon/assemblya/pull/35) Add timeline page from issue #34 layout — merged
- [#48](https://github.com/atherdon/assemblya/pull/48) Add About us page with team grid — merged
- [#89](https://github.com/atherdon/assemblya/pull/89) fix: replace remaining Git LFS pointers in static/img + docs/ — merged
- [#90](https://github.com/atherdon/assemblya/pull/90) fix: replace Git LFS pointer binaries in i18n/uk docs (1/2) — merged
- [#91](https://github.com/atherdon/assemblya/pull/91) fix: replace Git LFS pointer binaries in i18n/uk docs (2/2) — merged
- [#92](https://github.com/atherdon/assemblya/pull/92) fix: useBaseUrl for absolute /img JSX and correct steel-hornets paths — merged (retained from the previous version)
- [#97](https://github.com/atherdon/assemblya/pull/97) fix: demigrate LFS media, useBaseUrl imgs, live Pages url, inline test-deploy — merged
- [#98](https://github.com/atherdon/assemblya/pull/98) ci: verify images display correctly in website build output — merged
- [#99](https://github.com/atherdon/assemblya/pull/99) perf: smaller competitors/research images (brav batch 1/2) — merged
- [#100](https://github.com/atherdon/assemblya/pull/100) perf: smaller competitors/research images (brav batch 2/2) — merged
- [#102](https://github.com/atherdon/assemblya/pull/102) perf: recompress remaining competitors images (nayavu/etc.) — merged
- [#103](https://github.com/atherdon/assemblya/pull/103) style: apply prettier to files never formatted on main — merged (retained from the previous version)
- [#106](https://github.com/atherdon/assemblya/pull/106) updates from the fork — merged
- [#109](https://github.com/atherdon/assemblya/pull/109) chore: sync fork main into main (supersedes #106) — merged
- [#112](https://github.com/atherdon/assemblya/pull/112) chore(ci): bump documentation-actions to v2 — merged
- [#113](https://github.com/atherdon/assemblya/pull/113) chore(format): ignore generated docs/pages-index.md in Prettier — merged
- [#114](https://github.com/atherdon/assemblya/pull/114) chore(scripts): skip hidden refs and generated index in advisory checks — merged
- [#115](https://github.com/atherdon/assemblya/pull/115) fix(houdini): repoint hidden gallery image refs to the moved files — merged
- [#116](https://github.com/atherdon/assemblya/pull/116) docs(readme): document every CI workflow, generated files and extra scripts — merged (retained from the previous version)
- [#117](https://github.com/atherdon/assemblya/pull/117) ci: prefer documentation-actions short-name aliases — merged
- [#122](https://github.com/atherdon/assemblya/pull/122) ci: align with DA v2 aliases, Node 26, and auto-rebase options — merged
- [#123](https://github.com/atherdon/assemblya/pull/123) ci(auto-rebase): label conflicts, fail on skipped conflicts, report failing checks — merged
- [#126](https://github.com/atherdon/assemblya/pull/126) chore(deps): update dependency @types/react to ^19.3.4 — open
- [#127](https://github.com/atherdon/assemblya/pull/127) feat(i18n): add French locale and remove the patch file — merged
- [#128](https://github.com/atherdon/assemblya/pull/128) docs(uk): point roadmap images at the local plan files — merged
- [#129](https://github.com/atherdon/assemblya/pull/129) chore(deps): update dependency prettier to ^3.10.3 — open
- [#130](https://github.com/atherdon/assemblya/pull/130) chore(deps): update dependency eslint to ^10.17.0 — open
- [#131](https://github.com/atherdon/assemblya/pull/131) chore(deps): update node.js to v26.15.1 — open
- [#132](https://github.com/atherdon/assemblya/pull/132) docs: document root legacy artifacts (junk/, patch, impact-effort notes) — open
- [#133](https://github.com/atherdon/assemblya/pull/133) test(scripts): add node:test unit tests and fix nested paths in i18n sync check — open
- [#134](https://github.com/atherdon/assemblya/pull/134) fix(timeline): drop duplicated Vampire entry and add site data tests — open
- [#135](https://github.com/atherdon/assemblya/pull/135) chore(deps): update dependency typescript to ^7.1.2 — open
- [#136](https://github.com/atherdon/assemblya/pull/136) docs: add next-cycle execution plan — open

## Issues cited

- [#34](https://github.com/atherdon/assemblya/issues/34) timeline code — closed
- [#42](https://github.com/atherdon/assemblya/issues/42) Optimize heavy images to improve page load speed — open
- [#43](https://github.com/atherdon/assemblya/issues/43) Plan: move docs images to static/img (addendum to #42) — open
- [#44](https://github.com/atherdon/assemblya/issues/44) Roadmap: harden AssemBLYA for custom-domain launch — open
- [#45](https://github.com/atherdon/assemblya/issues/45) 30-step plan: brand presentation, knowledge base, and Instagram lead-gen landing — open (retained from the previous version)
- [#54](https://github.com/atherdon/assemblya/issues/54) UK i18n Pages and Files Inventory — open
- [#55](https://github.com/atherdon/assemblya/issues/55) UK i18n Complete Directory - Detailed Pages List with Edit Links — open
- [#56](https://github.com/atherdon/assemblya/issues/56) UK i18n Translation Status - Pages Needing Ukrainian Translation — open
- [#59](https://github.com/atherdon/assemblya/issues/59) make header great again — open
- [#70](https://github.com/atherdon/assemblya/issues/70) development/competitors sounds like a strange architectural choice by AI — open
- [#105](https://github.com/atherdon/assemblya/issues/105) Missing/corrupt images allowlisted in image check (need originals) — open
- [#124](https://github.com/atherdon/assemblya/issues/124) Add AUTO_REBASE_TOKEN secret (reminder) — open

## CI runs cited

- Latest scheduled link check: https://github.com/atherdon/assemblya/actions/runs/52370045811
- Latest scheduled auto-rebase: https://github.com/atherdon/assemblya/actions/runs/52334511863
- Build image check on the latest code merge: https://github.com/atherdon/assemblya/actions/runs/47643035032
- Deployment on the latest code merge: https://github.com/atherdon/assemblya/actions/runs/47643035488

Historical runs retained from the previous version:

- Auto-rebase run showing "No update required (state: unstable)": https://github.com/atherdon/assemblya/actions/runs/43329076768
- Format check failure on docs/pages-index.md (v2 bump PR): https://github.com/atherdon/assemblya/actions/runs/43943569111
- documentation-actions #137 (auto-rebase fix, released in v2.0.1): https://github.com/LLazyEmail/documentation-actions/pull/137
