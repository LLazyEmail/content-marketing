---
title: "From One db.json to Workspaces: How email-template-editor-nodejs Became the Backend of the LLazyEmail Editor"
status: draft
platform: dev.to, HackerNoon
target_date: TBD
tags: [nodejs, express, typescript, postgresql, api]
series: repo-series
repo: https://github.com/LLazyEmail/email-template-editor-nodejs
---

# From One db.json to Workspaces: How email-template-editor-nodejs Became the Backend of the LLazyEmail Editor

*Part of a series on the repositories behind LLazyEmail. The [email-template-editor-reactjs article](./email-template-editor-reactjs.md) covered the visual editor that builds an email as a tree of blocks. This one is about the server behind it: the REST API that stores those trees, renders them into HTML, and, since December 2026, knows who is asking.*

---

## The hook: a backend that slept for three years

On 11 March 2023, Vadim made the first commit, "init", at 11:06 Kyiv time and pushed "add server" seven minutes later. By the end of that day it had lowdb, CORS, a 50 MB body limit and endpoints to save, update, add and delete nodes of a template tree. By the end of May it could manage a library of reusable elements, write the generated HTML to `public/generated/nmtgTemplate.html` and return a link to it. Then it stopped: the last 2023 commit is `f24466d` on 31 May 2023.

For three and a half years the backend was one Express 4 file, `app.js`, one JSON file, `db.json`, and one template. `package.json` said `"version": "1.0.0"` and `"test": "echo \"Error: no test specified\" && exit 1"`.

On 11 November 2026 it woke up. [PR #2](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/2) replaced `app.js` with a layered Express 5 and TypeScript service (v2). Six weeks later it had an OpenAPI contract, multiple templates and a sent-emails log (v3), Postgres instead of `db.json`, and finally accounts and workspaces (v4). The tree model is the same one from 2023. Almost everything around it is new.

This article is a snapshot, measured on 29 December 2026 (Kyiv time) at `main` = `5a565c6`.

---

## What it is, and why it exists

[email-template-editor-nodejs](https://github.com/LLazyEmail/email-template-editor-nodejs) is the REST API for the [LLazyEmail email template editor](https://github.com/LLazyEmail/email-template-editor-reactjs). The README puts it in one paragraph: "Users sign in and share templates in workspaces. It stores email templates (each one a tree of template parts plus its own library of reusable elements), renders a template into a single HTML email and keeps a log of sent emails."

The split is deliberate. The frontend is a Next.js app that draws the tree, edits nodes, keeps a live preview and runs an AI assistant in the browser. It does not persist anything. The backend owns the data, the official rendering step and, now, access control. The frontend talks to it at `http://localhost:9000` by default.

The repository is public, has 1 star and 0 forks, and has no licence file even though `package.json` declares `"license": "ISC"`. `package.json` is at version `4.0.0` and marked private, so nothing is published to npm. It has 45 commits on `main`: 27 from 2023 and 18 from 2026, all by Vadim. It tracks 106 files.

### How it pairs with the frontend

The contract between the two repositories is [`openapi.json`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/openapi.json): OpenAPI 3.1, generated from the same zod schemas the routers validate with, and served at `GET /openapi.json`. It lists 22 paths and 32 operations. I compared it with `src/api/openapi.json` in the frontend at `master` = `994e05b`, and the two files are byte-identical. The frontend copies it by hand with `npm run api:sync`; nothing checks automatically that the copies stay equal.

The pull request template makes the coupling explicit: "Breaking API change → matching PR in email-template-editor-reactjs linked". The v4 README says the same about deployment: "Deploy it together with the matching frontend".

The frontend also renders the tree itself for the instant preview. Its `src/editor/Main/Preview/renderTemplate.ts` says it renders "the same way the backend's `POST /generate` does" and asks to "keep the two in sync". That comment is stale in two ways: `POST /generate` became `POST /templates/:templateId/generate` in v3, and there is no generated file to overwrite any more. There is no shared test that proves the two renderers agree.

---

## A short history

| Date | Change | Version |
| --- | --- | --- |
| 11 Mar – 31 May 2023 | Express 4 + lowdb, one template, generated file on disk | 1.0.0 |
| 11 Nov 2026 | [#2](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/2) rewrite on Express 5 + TypeScript, layered architecture, REST routes | 2.0.0 |
| 19 Nov 2026 | [#3](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/3) valid sample data; [#4](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/4) OpenAPI contract, `AGENTS.md`, Claude Code setup, Node 24 | 2.0.0 |
| 23 Nov 2026 | [#5](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/5) audit fixes and Renovate; [#6](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/6) contract test fails on undocumented routes | 2.0.0 |
| 1 Dec 2026 | [#7](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/7) multiple templates and a sent-emails log | 3.0.0 |
| 20 Dec 2026 | [#13](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/13) Postgres (Drizzle) instead of `db.json` | 3.0.0 |
| 23 Dec 2026 | [#14](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/14) accounts, sessions and workspaces | 4.0.0 |

The route names tell the same story. v1 used verbs in the path (`POST /save-template-tree`, `POST /add-node-tree`, `GET /all-elements`). v2 moved to REST (`PUT /tree`, `POST /tree/nodes`, `GET /elements`). v3 put every tree and element route under `/templates/:templateId`. v4 moved the lists under `/workspaces/:workspaceId`. The README keeps a migration table for each step.

---

## Architecture

```mermaid
flowchart TB
  FE["email-template-editor-reactjs<br/>Next.js editor, session cookie"] -->|HTTPS + credentials| MW
  subgraph API["email-template-editor-nodejs (Express 5)"]
    MW["helmet → cors → request-id → pino-http<br/>→ trusted-origin → json (50mb) → static"]
    PUB["public: /health, /openapi.json,<br/>/auth/*, /generated/:templateId.html"]
    AUTH["requireUser<br/>session cookie → users"]
    ACC["access checks<br/>/workspaces/:workspaceId<br/>/templates/:templateId<br/>/sent-emails/:id"]
    R["routers + zod validate()<br/>auth, workspaces, templates,<br/>tree, elements, generate, sent-emails"]
    C["controllers<br/>HTTP only"]
    S["services<br/>business rules, throw AppError"]
    REPO["repository interfaces<br/>src/storage/repositories.ts"]
    ERR["not-found → error-handler<br/>{ error: { code, message, details?, requestId } }"]
  end
  MW --> PUB
  MW --> AUTH --> ACC --> R --> C --> S --> REPO
  R -.-> ERR
  REPO --> PG[("Postgres<br/>users, sessions, workspaces,<br/>workspace_members, templates, sent_emails")]
  GEN["generate-html.ts<br/>tree → HTML"] --- S
```

The code follows the diagram closely:

- [`src/server.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/server.ts) loads and validates the config, connects to `DATABASE_URL`, applies the migrations in `drizzle/`, and only then listens. On `SIGTERM` or `SIGINT` it stops accepting connections, closes idle ones, closes the pool, and forces an exit after 10 seconds. If startup fails, it prints the error with every `cause`, because Drizzle wraps database errors and the real reason (connection refused, wrong password) is otherwise hidden.
- [`src/app.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/app.ts) builds the middleware chain. Helmet runs with its own Content-Security-Policy off, because generated emails are full HTML documents with inline styles; they get a sandbox header instead. CORS allows credentials and only the origins in `CORS_ORIGIN`.
- [`src/routes.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/routes.ts) is the composition root. It creates services and controllers from the repositories, mounts the public routes first, then `requireUser`, then the access checks, then the feature routers.
- Each module in `src/modules/` has a router (routes and validation), a controller (reads `req`, writes `res`), a service (rules) and zod schemas. Dependencies arrive through constructors, so tests can swap the database.

### Configuration

[`src/config/env.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/config/env.ts) validates the environment with zod and stops the server on a bad value. `DATABASE_URL` is required. `PORT` defaults to 9000, `BODY_LIMIT` to `50mb` (the limit from 2023), and `CORS_ORIGIN` to `http://localhost:3000`. `CORS_ORIGIN` must be a list of bare origins: `*` is rejected, "because the API uses cookies". `REGISTRATION_ENABLED`, `COOKIE_SECURE` (on by default in production) and `TRUST_PROXY` came with v4.

One small trap: [`.env.example`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/.env.example) still says `CORS_ORIGIN=*`. Copying it to `.env` makes the server refuse to start with `Invalid environment configuration: CORS_ORIGIN: ... "*" is not possible because the API uses cookies`. I checked this against the built config.

---

## Authentication and access

v4 added accounts in [#14](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/14). The design is small and careful:

- **Passwords** are hashed with scrypt in [`src/modules/auth/password.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/auth/password.ts), with `N = 2^15, r = 8, p = 3` and a 16-byte salt. The stored form is `scrypt$N$r$p$salt$key`, so the parameters can be raised later. The password is normalized with NFKC, and verification uses `timingSafeEqual`.
- **Login timing.** When the email is unknown, `AuthService.login` still runs scrypt against a dummy hash, so a missing account and a wrong password take about the same time. Both return `401 INVALID_CREDENTIALS`.
- **Sessions** are a random 256-bit token in a cookie named `session`, `HttpOnly` and `SameSite=Lax`, valid for 30 days. The database stores only the SHA-256 hash of the token, so a leaked table signs nobody in. Starting a session also deletes expired sessions, which avoids a scheduler.
- **Default deny.** In `routes.ts`, everything mounted after `router.use(signedIn)` needs a session. Only `/health`, `/openapi.json`, the `/auth` routes and `/generated` are public.
- **CSRF.** [`trusted-origin.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/common/middleware/trusted-origin.ts) rejects unsafe methods whose `Origin` header is not in `CORS_ORIGIN` with `403 ORIGIN_NOT_ALLOWED`.
- **Rate limits.** Registration allows 20 per hour and failed logins 20 per 15 minutes, per client address; adding members allows 30 per 15 minutes, per user. The counters live in memory, so each API instance counts on its own.

### Workspaces

A workspace has one admin, the person who created it, and any number of members. Members can do everything with templates, generate and send; only admins add or remove members, rename or delete the workspace. A member can leave, but the admin cannot (`409 LAST_ADMIN`). Members are added by email, and the person must already have an account (`404 USER_NOT_FOUND`).

Access is checked once per prefix in [`src/modules/workspaces/access.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/workspaces/access.ts): `/workspaces/:workspaceId`, `/templates/:templateId` and `/sent-emails/:id`. For a template, the check joins the template to the caller's membership in its workspace. The rule that matters most: to someone outside a workspace, the workspace and everything in it answers **404**, exactly as if it did not exist. 403 is only for members who are not admins. Roles are read from the database on every request, so removing a member takes effect immediately.

Rows that have no workspace, from before v4 or from an import, join no membership, so nobody can see them until `npm run db:assign-workspace -- <workspaceId>` moves them.

---

## Storage

[#13](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/13) replaced `db.json` with Postgres through Drizzle ORM. [`src/storage/schema.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/storage/schema.ts) defines six tables: `users`, `sessions`, `workspaces`, `workspace_members`, `templates` and `sent_emails`. There are two migrations: `drizzle/0000_init.sql` creates `templates` and `sent_emails`, and `drizzle/0001_auth_workspaces.sql` adds the account tables and a nullable `workspace_id` to both existing tables.

A template is one row. Its tree and its elements are `jsonb` columns with the same shape the API returns, so a template is read and written whole. `sent_emails.template_id` deliberately has no foreign key, so log entries outlive the template they came from; they keep a snapshot of the HTML and the template name. Deleting a workspace, on the other hand, cascades to its templates and sent emails. Both tables have an identity column `seq` that orders rows with equal timestamps.

Services never import Drizzle. They depend on the interfaces in [`src/storage/repositories.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/storage/repositories.ts), implemented for Postgres in `pg-repositories.ts`. The most important method is `templates.update(id, mutate)`:

```ts
update<T>(id: string, mutate: (template: Template) => T | Promise<T>): Promise<T> {
  return this.db.transaction(async (tx) => {
    // FOR UPDATE: a concurrent update of the same template waits until this one commits.
    const [row] = await tx.select().from(templates).where(eq(templates.id, id)).for("update");
    if (!row) throw templateNotFound(id);
    const template = toTemplate(row);
    // A throw here rolls the transaction back: nothing is written.
    const result = await mutate(template);
    await tx.update(templates).set({ /* name, tree, elements, updatedAt */ }).where(eq(templates.id, id));
    return result;
  });
}
```

Every change to a template's name, tree or elements goes through this locked transaction, so two editors changing the same template cannot lose each other's writes, and a failed change (a duplicate key, a missing parent) writes nothing. The API itself keeps no state between requests, so it can run as several instances.

`db.json` is still in the repository, but now only as sample data: one template, "Default template", a complete No More To-Go "Weekly Menu" issue, and an empty sent-emails log. `npm run db:import-json -- ./db.json` loads it through `src/storage/json-import.ts`, which also accepts the v2 shape `{ recipeTemplate: { tree, options } }` and skips ids that already exist.

---

## The modules

### Templates

`templates` handles the list and CRUD. A new template gets a random UUID, an empty tree and an empty element library. Lists return summaries without the tree or elements, most recently changed first. `touch()` in `templates.helpers.ts` updates `updatedAt` after every change, and every tree and element mutation calls it.

### Tree

A tree node is `{ key, title, value, children? }`. The root's `value` is the HTML document; a child's `title` is the placeholder it fills in its parent, such as `{{items}}`. [`tree.helpers.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/tree/tree.helpers.ts) holds the pure functions `findNode`, `collectKeys`, `addNode`, `updateNode` and `deleteNode`, descendants of the `src/treeHelpers/` files from 2023. `TreeService` enforces that node keys are unique within a template: replacing the tree, or adding a node with its subtree, fails with `409 CONFLICT` on a duplicate. A missing node or parent is a 404.

### Elements

Each template has its own library of reusable elements, `{ key, title, value }`. The library is the palette the editor offers; the backend only stores it and keeps keys unique. In the sample data the elements are `{{twoBlocks}}`, `{{recipeCard}}` and `{{textBlock}}`.

### Generate

The renderer, [`generate-html.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/generate/generate-html.ts), is 21 lines and still does what the 2023 `generateHTML.js` did: for each child, replace the first occurrence of the child's `title` inside its parent's `value` with the child's rendered value. One detail changed for safety: the replacement is a function, `() => rendered`, so sequences like `$&` or `$$` in email HTML are inserted literally instead of being expanded by `String.replace`.

`POST /templates/:templateId/generate` renders the tree to check it, returning `422 TREE_EMPTY` if there is nothing to render, and answers `{ url }` pointing at `/generated/<templateId>.html`. **Nothing is written to disk.** That URL renders the template's current tree from the database on every request, so it always shows the latest version, and it stops working when the template is deleted.

That URL is public: anyone with the link can open it without an account. Because it serves user-written HTML from the API's own origin, the controller sets `Content-Security-Policy: sandbox allow-popups allow-popups-to-escape-sandbox`. Without it, a script in a template could call the API with the session cookie of whoever opens the link.

The test fixture shows the behaviour. In `test/fixtures/treeDataExample.json`, the node `{{anotherBlock}}` contains `{{href}}{{text}}{{image}}` but only has a child for `{{href}}`. In `treeDataExample.expected.html`, the result is `https://example.com{{text}}{{image}}`: placeholders without a matching child stay as they are.

### Sent emails

`POST /templates/:templateId/send` takes 1 to 50 recipients and a subject of up to 300 characters, renders the template and stores a log entry with `status: "logged"`. It delivers nothing: there is no mail transport yet. `GET /workspaces/:workspaceId/sent-emails` lists entries newest first without the HTML, and `GET /sent-emails/:id` returns one entry with it.

### Errors

Every error has one shape, `{ error: { code, message, details?, requestId } }`, produced by [`error-handler.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/common/middleware/error-handler.ts). `requestId` matches the `X-Request-Id` header and the logs. Validation errors list every issue with its location and path. Bodies that are too large become `413 PAYLOAD_TOO_LARGE`, invalid JSON becomes `400 INVALID_JSON`, and unexpected errors become `500 INTERNAL_ERROR` with details only in the logs (plus a stack trace in development).

There is one known hole. A malformed percent-escape in the path, such as `GET /templates/%E0%A4%A`, makes the router raise a `URIError` with status 400, but without `expose`, so the handler's generic 4xx branch skips it and the client gets **500 `INTERNAL_ERROR`**. I reproduced this on `main` at `5a565c6` with a signed-in request. [PR #12](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/12) fixes it, but that PR is still open and outdated.

---

## Build, run and deploy

- **Local:** `docker compose up -d postgres` starts Postgres 17, then `npm run dev` runs the TypeScript sources with `tsx` and hot reload on port 9000. `npm run dev`, `npm start`, `npm run db:import-json` and drizzle-kit read `.env` when it exists.
- **Production:** `npm run build` compiles `src/` to `dist/` with `tsconfig.build.json`, and `npm start` runs `dist/server.js`.
- **Docker:** the [`Dockerfile`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/Dockerfile) is multi-stage on `node:24-alpine`. The runtime image installs production dependencies only, copies `dist`, `drizzle` and `public`, runs as the `node` user, and has a health check on `/health`. It holds no data; you pass `DATABASE_URL`. `docker-compose.yml` runs Postgres 17 and the API with hot reload for development.
- **Scripts:** `scripts/write-openapi.ts` regenerates `openapi.json`, `scripts/import-json.ts` imports old files, `scripts/assign-workspace.ts` moves unassigned rows into a workspace, and `scripts/set-password.ts` sets a new password read from stdin and signs the user out everywhere.

---

## Tests and CI

I ran `npm test` on `main` at `5a565c6`: **9 test files, 191 tests, all passing**.

| File | Tests |
| --- | --- |
| `test/app.test.ts` | 79 |
| `test/auth.test.ts` | 51 |
| `src/storage/json-import.test.ts` | 16 |
| `src/storage/pg-repositories.test.ts` | 15 |
| `src/config/env.test.ts` | 10 |
| `src/modules/tree/tree.helpers.test.ts` | 7 |
| `src/modules/generate/generate-html.test.ts` | 5 |
| `src/modules/auth/password.test.ts` | 4 |
| `test/openapi.test.ts` | 4 |

The tests need no Postgres server. [`test/helpers/db.ts`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/test/helpers/db.ts) starts PGlite, Postgres compiled to WebAssembly, in the process and applies the real migrations. The repositories accept any Drizzle Postgres database, so the same code runs in tests and in production. `test/helpers/users.ts` seeds Ada, admin of a workspace, and Eve, who is in no workspace, for the access tests.

`test/openapi.test.ts` is the contract guard added in #4 and tightened in #6. It fails if the committed `openapi.json` is stale, if it documents a route the app does not have, if the app has a route it does not document, or if the wrong routes are marked public.

[`.github/workflows/ci.yml`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/.github/workflows/ci.yml) has two jobs: `build` runs lint, `format:check`, typecheck, tests and build on the Node version in `.nvmrc` (24), and `docker` builds the image without starting it. The latest `main` run, [51372209757](https://github.com/LLazyEmail/email-template-editor-nodejs/actions/runs/51372209757) for `5a565c6`, succeeded. CI never starts the server against a real Postgres, and there is no coverage script. Renovate keeps dependencies current, holds TypeScript below 7 because typescript-eslint does not support it yet, and automerges patch updates of dev tooling.

[`AGENTS.md`](https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/AGENTS.md) describes the v4 architecture, the rules (validate with zod, throw `AppError`, persist only through repositories, no `console.*`) and the agent tooling in `.claude/`: a format-and-lint hook and an `add-endpoint` skill with the checklist for a new route.

---

## Design decisions and trade-offs

1. **Keep the tree, replace the frame.** The node shape and the placeholder rendering survived from 2023 through four major versions. Rewriting the layers around a stable data model kept the frontend changes manageable.
2. **One row per template.** Storing the tree and elements as `jsonb` keeps the API shape and the storage shape identical, and makes a locked read-modify-write simple. The cost is that every node edit rewrites the whole template.
3. **Repository interfaces.** Services depend on ports, which made the move from a JSON file to Postgres, and running tests on PGlite, a storage change rather than a rewrite.
4. **404 instead of 403 for outsiders.** Hiding the existence of other workspaces avoids leaking ids, at the price of less precise errors for legitimate users who lost access.
5. **Generated links are live and public.** Rendering on every request removes stale files, but anyone with the link can read the email. The sandbox header limits the damage a script could do.
6. **Send means log.** The log with HTML snapshots is useful on its own and leaves delivery for later.
7. **Contract first.** Generating OpenAPI from the zod schemas, and testing that it matches the routes, keeps the frontend honest, but syncing the copy is still manual.

---

## How to use it or contribute

Register, create a workspace, create a template, then edit its tree:

```bash
curl -c jar -H 'Content-Type: application/json' \
  -d '{"email":"ada@example.com","name":"Ada","password":"correct horse"}' localhost:9000/auth/register
curl -b jar localhost:9000/workspaces
```

Contributors branch from `main`, keep one concern per PR, and run `npm run lint && npm run typecheck && npm run format:check && npm test && npm run build`, plus `npm run openapi` if routes or schemas changed. `.github/CODEOWNERS` requests review from `@vadim9999`.

---

## What's next

There are no open issues, but seven open pull requests, and five of them are stuck in the past.

| PR | State | Behind `main` | Notes |
| --- | --- | --- | --- |
| [#8](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/8) CONTRIBUTING.md and ISC LICENSE | draft | 12 | `CONTRIBUTING.md` still lists `DB_FILE` |
| [#9](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/9) edge-case tests | open, conflicting | 12 | changes requested by Vadim on 22 Dec: tests use the removed JSON file store |
| [#10](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/10) `docs/api.md` | draft | 12 | describes v3 routes, mentions `DB_FILE`, no `/auth` or workspaces |
| [#11](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/11) architecture docs and HTTP smoke tests | draft | 12 | smoke test imports the removed `json-file-store` |
| [#12](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/12) validation docs, tests, malformed-escape fix | open | 12 | Vadim noted it will break CI on current `main` |
| [#15](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/15) next-cycle execution plan | draft | 0 | audits #8–#12 and proposes an order |
| [#16](https://github.com/LLazyEmail/email-template-editor-nodejs/pull/16) shared auto-rebase workflow | draft | 0 | calls `LLazyEmail/pr-rebase` `reusable-auto-rebase.yml` pinned to `d21107a` (v1.0.0) |

#8–#12 were all opened on 19 December, before Postgres (#13) and accounts (#14) landed. Their green checks are from that old base. The plan in #15 recommends not merging any of them as they stand, updating each by merging `main` into its branch, and going in the order #12, #8, #10, #11, #9, because #12 is the only one that fixes production behaviour and #11 and #12 refer to `docs/api.md` from #10. It also proposes a scheduled check that compares `openapi.json` with the frontend copy, shared rendering fixtures for the two renderers, a CI job that starts the image against Postgres 17, a migration upgrade test, and coverage reporting.

Smaller fixes on `main` itself: `.env.example` still sets `CORS_ORIGIN=*`, and the README's "Migrating from v2 to v3" section still says to get the imported template's id from `GET /templates`, which v4 replaced with `GET /workspaces/:workspaceId/templates`. There is still no `LICENSE` file.

The plan leaves five decisions to me: whether to keep and update all five old PRs, whether to add auto-rebase with merge-based updates, whether to keep the local renderer and only evaluate `@llazyemail/generate-template` in a document, whether sending stays log-only for this cycle, and whether generated HTML links stay open to anyone who has them.

If you maintain a small backend for a frontend you also own, the lesson is the one this repository learned in six weeks: keep the data model stable, put persistence behind interfaces, generate the contract from the validation schemas, and treat "behind `main`" as a real status even when the checks are green.

---

*Sources and links: see [`email-template-editor-nodejs-sources.md`](./email-template-editor-nodejs-sources.md).*
