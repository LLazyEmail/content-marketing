# Sources: email-template-editor-nodejs article

All facts in [`email-template-editor-nodejs.md`](./email-template-editor-nodejs.md) come from these files, PRs, issues and runs. Measured on 29 December 2026 (Kyiv time) at `LLazyEmail/email-template-editor-nodejs` `main` = `5a565c6` (`5a565c6adf84f3d4adbca53898f8044dd4877aa1`, commit date 23 December 2026, 17:43 Kyiv time).

## Repository

- Repo: https://github.com/LLazyEmail/email-template-editor-nodejs (public, default branch `main`)
- Created: 11 March 2023, 11:03 Kyiv time (`2023-03-11T09:03:01Z`); first commit `429ee0c` (`init`, Vadim, 11:06 Kyiv); `80005e3` `add server` at 11:13 Kyiv
- 45 commits on `main` (`git rev-list --count HEAD`): 27 from 2023, 18 from 2026; all 45 by Vadim (`git shortlog -sn HEAD`)
- Last 2023 commit: `f24466d` `enpoint generate - return generated link`, 31 May 2023
- First 2026 change: `0e7a9f0` Merge pull request #2, 11 November 2026
- 106 tracked files (`git ls-files | wc -l`); 3,145 lines of non-test TypeScript under `src/`; 1,764 lines of `*.test.ts`
- 1 star, 0 forks; no `LICENSE` file; `package.json` has `"license": "ISC"`, `"version": "4.0.0"`, `"private": true`
- State before #2 (`f24466d`): `package.json` version `1.0.0`, Express `4.18.2`, lowdb `5.1.0`, `"test": "echo \"Error: no test specified\" && exit 1"`; files `app.js`, `db.json` (shape `{ recipeTemplate: { tree, options } }`), `src/generateHTML.js`, `src/treeHelpers/{addItem,deleteItem,updateItem}.js`; `app.js` wrote `public/generated/nmtgTemplate.html`
- Versions by commit (`git show <sha>:package.json`): `0e7a9f0`, `d0e2fbc`, `31177aa`, `a82f809`, `0ab173b` = 2.0.0; `c89d7fb`, `90c8a9b` = 3.0.0; `5a565c6` = 4.0.0

## Files quoted or described

- README (description, scripts, architecture, storage, configuration, accounts and access, endpoint table, errors, v1→v4 migration tables, Docker, sample data; stale `GET /templates` sentence on line 250): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/README.md
- Agent guide (stack, architecture, access rules, contract, test helpers): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/AGENTS.md
- Package manifest (scripts, dependencies: Express ^5.3.0, drizzle-orm, pg, zod ^4, pino, helmet, cors, cookie, express-rate-limit; dev: PGlite, Vitest, Supertest): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/package.json
- Example environment (`CORS_ORIGIN=*`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/.env.example
- Bootstrap and shutdown: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/server.ts
- Middleware chain: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/app.ts
- Composition root, public routes before `requireUser`: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/routes.ts
- Config validation (`CORS_ORIGIN` must be bare origins): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/config/env.ts
- Drizzle schema (six tables): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/storage/schema.ts
- Migrations: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/drizzle/0000_init.sql and https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/drizzle/0001_auth_workspaces.sql
- Database connection and migrations folder: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/storage/database.ts
- Repository interfaces: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/storage/repositories.ts
- Postgres repositories (`update` with `SELECT … FOR UPDATE`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/storage/pg-repositories.ts
- Types (`Template`, `SentEmail`, `DbData`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/storage/db.types.ts
- db.json import and `normalize()`: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/storage/json-import.ts
- Sample data (one template "Default template", 0 sent emails, elements `{{twoBlocks}}`, `{{recipeCard}}`, `{{textBlock}}`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/db.json
- Password hashing (scrypt `N = 2^15, r = 8, p = 3`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/auth/password.ts
- Sessions and `requireUser`: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/auth/session.ts
- Auth service (dummy hash, 30-day sessions, SHA-256 token hash): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/auth/auth.service.ts
- Rate limits: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/auth/auth.router.ts, https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/workspaces/workspaces.router.ts, https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/common/middleware/rate-limit.ts
- Origin check: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/common/middleware/trusted-origin.ts
- Workspace access checks: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/workspaces/access.ts
- Workspace rules (`LAST_ADMIN`, `USER_NOT_FOUND`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/workspaces/workspaces.service.ts
- Templates service and `touch()`: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/templates/templates.service.ts, https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/templates/templates.helpers.ts
- Template id and name limits: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/templates/templates.schemas.ts
- Tree helpers and service (unique keys): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/tree/tree.helpers.ts, https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/tree/tree.service.ts
- Elements service: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/elements/elements.service.ts
- Renderer (21 lines, replacer function): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/generate/generate-html.ts
- Generate service (`TREE_EMPTY`, no files written): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/generate/generate.service.ts
- Generated HTML sandbox header: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/generate/generate.controller.ts
- Sent emails (log only, `status: "logged"`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/sent-emails/sent-emails.service.ts
- Send limits (1–50 recipients, subject up to 300): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/sent-emails/sent-emails.schemas.ts
- Error handler (no `URIError` branch): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/common/middleware/error-handler.ts
- Validation middleware: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/common/middleware/validate.ts
- Error classes: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/common/errors.ts
- OpenAPI builder: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/openapi.ts
- OpenAPI document (3.1.0, `info.version` 4.0.0, 22 paths, 32 operations): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/openapi.json
- Contract test (4 tests): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/test/openapi.test.ts
- Render fixtures: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/test/fixtures/treeDataExample.json, https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/test/fixtures/treeDataExample.expected.html
- PGlite test database: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/test/helpers/db.ts
- Test users (Ada, Eve): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/test/helpers/users.ts
- Scripts: https://github.com/LLazyEmail/email-template-editor-nodejs/tree/main/scripts
- Dockerfile (multi-stage, `node:24-alpine`, `USER node`, health check): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/Dockerfile
- Compose file (Postgres 17 + API with hot reload): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/docker-compose.yml
- CI (`build` and `docker` jobs, `contents: read`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/.github/workflows/ci.yml
- Renovate (TypeScript `<7`, `@types/node` `<25`, dev patch automerge): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/renovate.json
- CODEOWNERS (`* @vadim9999`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/.github/CODEOWNERS
- PR template (frontend PR for breaking changes): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/.github/pull_request_template.md
- Node version (`24`): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/.nvmrc
- Claude Code setup: https://github.com/LLazyEmail/email-template-editor-nodejs/tree/main/.claude

## Frontend pairing

- Frontend repo (`master` = `994e05b`, 23 December 2026, 17:37 Kyiv time): https://github.com/LLazyEmail/email-template-editor-reactjs
- Frontend OpenAPI copy, byte-identical to the backend's (`cmp`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/api/openapi.json
- `api:sync` script (`node scripts/pull-openapi.mjs && npm run api:types`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/package.json
- Client renderer comment ("same way the backend's `POST /generate` does", "keep the two in sync", "without overwriting the generated file"): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/Preview/renderTemplate.ts
- Frontend article: [`email-template-editor-reactjs.md`](./email-template-editor-reactjs.md)

## Behaviour checks (local, `main` at `5a565c6`, Node 24.24.0)

- `npm ci && npm test`: 9 test files, 191 tests passed. Per file (`vitest run --reporter=verbose`): `test/app.test.ts` 79, `test/auth.test.ts` 51, `src/storage/json-import.test.ts` 16, `src/storage/pg-repositories.test.ts` 15, `src/config/env.test.ts` 10, `src/modules/tree/tree.helpers.test.ts` 7, `src/modules/generate/generate-html.test.ts` 5, `src/modules/auth/password.test.ts` 4, `test/openapi.test.ts` 4.
- Malformed percent-escapes, signed-in Supertest requests against `createApp()` on PGlite: `GET /templates/%E0%A4%A` → 500 `INTERNAL_ERROR`; `GET /generated/%E0%A4%A.html` → 500 `INTERNAL_ERROR`; `GET /templates/t1/tree/nodes/%ZZ` → 404 (template `t1` does not exist, access check answers first).
- `loadConfig({ DATABASE_URL: "postgres://x", CORS_ORIGIN: "*" })` throws `Invalid environment configuration: CORS_ORIGIN: must be a comma-separated list of origins such as https://app.example.com (no path or trailing slash; "*" is not possible because the API uses cookies)`.
- `npm audit`: 0 vulnerabilities.
- Dependabot alerts API: "Dependabot alerts are disabled for this repository" (HTTP 403), so no alert data is cited.

## Pull requests

Merged:

- #2 Rewrite API on Express 5 + TypeScript with layered architecture, merged 11 Nov 2026: https://github.com/LLazyEmail/email-template-editor-nodejs/pull/2
- #3 Make the sample data in db.json valid, merged 19 Nov 2026: https://github.com/LLazyEmail/email-template-editor-nodejs/pull/3
- #4 Add an OpenAPI contract, agent guide and Claude Code setup; move to Node 24, merged 19 Nov 2026: https://github.com/LLazyEmail/email-template-editor-nodejs/pull/4
- #5 Fix npm audit findings and turn on Renovate, merged 23 Nov 2026: https://github.com/LLazyEmail/email-template-editor-nodejs/pull/5
- #6 Fail the contract test when a route is not documented, merged 23 Nov 2026: https://github.com/LLazyEmail/email-template-editor-nodejs/pull/6
- #7 Support multiple templates and log sent emails, merged 1 Dec 2026: https://github.com/LLazyEmail/email-template-editor-nodejs/pull/7
- #13 Store templates in Postgres (Drizzle) instead of db.json, merged 20 Dec 2026: https://github.com/LLazyEmail/email-template-editor-nodejs/pull/13
- #14 Add accounts and workspaces (API v4), merged 23 Dec 2026, 17:43 Kyiv: https://github.com/LLazyEmail/email-template-editor-nodejs/pull/14
- #1 Configure Renovate (by renovate, closed unmerged): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/1

Open (checked 29 December 2026):

- #8 Add CONTRIBUTING.md and ISC LICENSE (draft; 12 behind; MERGEABLE/CLEAN; `CONTRIBUTING.md` line 23 lists `DB_FILE`): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/8
- #9 Add edge-case tests for backend modules, config and storage (not draft; 12 behind; CONFLICTING/DIRTY; review by vadim9999 CHANGES_REQUESTED on 22 Dec 2026, 15:20 Kyiv): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/9
- #10 Add HTTP API reference (docs/api.md) and link it from AGENTS.md (draft; 12 behind; `docs/api.md` lists v3 routes such as `GET /templates` and `GET /sent-emails`, mentions `DB_FILE`, no `/auth` routes): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/10
- #11 Add architecture docs and end-to-end HTTP smoke tests (draft; 12 behind): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/11
- #12 Add validation and error docs, edge-case tests, and fix 500 on malformed URL escapes (not draft; 12 behind; review by vadim9999 COMMENTED on 22 Dec 2026, 15:09 Kyiv): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/12
- #15 docs: add next-cycle execution plan (draft; based on `5a565c6`; adds `docs/plans/next-cycle-execution-plan.md`): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/15
- #16 ci: add shared auto-rebase workflow (draft; based on `5a565c6`; adds `.github/workflows/auto-rebase-prs.yml`): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/16
- Behind/ahead counts: `git rev-list --left-right --count origin/main...origin/<branch>`; #8–#12 each branch from `c89d7fb`.
- All seven open PRs show `build` and `docker` as SUCCESS; for #8–#12 those runs predate #13 and #14.
- Issues: none, open or closed (`gh issue list --state all`).

## Runs

- Latest `main` CI run 51372209757 for `5a565c6`, success, 23 Dec 2026, 17:43 Kyiv: https://github.com/LLazyEmail/email-template-editor-nodejs/actions/runs/51372209757
- Previous `main` CI runs: 50642869453 (`90c8a9b`, 20 Dec 2026), 46640468460 (`c89d7fb`, 1 Dec 2026), both success.
