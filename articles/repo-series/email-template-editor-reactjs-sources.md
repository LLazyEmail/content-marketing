# Sources: email-template-editor-reactjs article

All facts in [`email-template-editor-reactjs.md`](./email-template-editor-reactjs.md) come from these files, PRs, issues and runs. First measured on 17 November 2026 (Kyiv time) at `master` = `d1ad702d22ccbd0853418822a74cc10af45f3527` (commit date 16 November 2026, 22:07 Kyiv time). Refreshed on 29 December 2026 (Kyiv time) at `master` = `994e05bf4c09366787641519d4f072f0ba328639` (merge of #79, 23 December 2026, 17:37 Kyiv time).

## Repository

- Repo: https://github.com/LLazyEmail/email-template-editor-reactjs
- Default branch: `master`
- Created: 11 March 2023, 10:01 Kyiv time (`2023-03-11T08:01:01Z`); first commit `89fb45f` (`init`, Vadim)
- 140 commits on `master` (`git rev-list --count master`); 49 of them after `d1ad702`
- Authors on `master`: Vadim 85, Arthur Tkachenko 52, petroved 2, renovate[bot] 1 (`git shortlog -sn master`)
- 2023 commits: 28, all Vadim; last feature commit 31 May 2023 (`add notification about success generation`); `Add renovate.json` on 15 December 2023
- 2026 commits: 112, starting 21 October 2026 (Arthur 52, Vadim 57, petroved 2, renovate[bot] 1)
- 112 commits in the 90 days before the refresh (`git log --since='90 days ago'`)
- 2 stars, 0 forks; no licence file; description empty; `package.json` version `0.2.0`, `"private": true` (since #42), `engines.node` `>=24`
- Versions from `package-lock.json`: Next.js 16.5.1, React 19.3.1, antd 6.7.3, AI SDK (`ai`) 7.1.5, TanStack Query 5.108.9, axios 1.22.0, TypeScript 6.0.3, Vitest 5.1.2
- Companion backend: https://github.com/LLazyEmail/email-template-editor-nodejs (created 11 March 2023, 11:03 Kyiv time, `2023-03-11T09:03:01Z`); `main` at `5a565c6`, `package.json` version `4.0.0`, Node 24, Express 5, Postgres + Drizzle ORM
- Sizes (`wc -l`, excluding tests): `src/` + `app/` TypeScript 7,759 lines including the generated `src/api/openapi.types.ts` (2,377), about 5,382 hand-written; `src/ai/tools.ts` 612; `src/editor/Main/Chat/ChatPanel.tsx` 328; `src/ai/compose.ts` 244; `src/workspaces/WorkspacePage.tsx` 218; `src/editor/Main/Main.tsx` 217; `src/editor/Main/TemplateTree/TemplateTree.tsx` 181; `src/ai/agent.ts` 104
- Tests: 223 unit tests in 32 files (`npm run test:coverage`: 32 files, 223 passed; statements 92.89%, branches 83.09%, functions 92.66%, lines 94.06%); 19 Playwright tests in 9 spec files (`npx playwright test --list`)
- Coverage thresholds (`vitest.config.mts`): lines 93, statements 91, functions 91, branches 81
- OpenAPI sync: `src/api/openapi.json` is identical to `email-template-editor-nodejs` `main` `openapi.json` (`info.version` `4.0.0`, compared on 29 December 2026); last changed in `a02fcfd` (#79)

## Files quoted or described

- README (description, problems, pages, workspaces, screenshots, AI assistant, key handling, localhost cookie note): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/README.md
- Package manifest (version 0.2.0, private, engines, scripts including `api:sync`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/package.json
- Home page (redirects to `/templates`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/app/page.tsx
- Editor route: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/app/templates/%5Bid%5D/page.tsx
- Root layout (`dynamic = "force-dynamic"`, theme from cookie and client hint, `suppressHydrationWarning` on `body`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/app/layout.tsx
- App shell (AuthGate, sidebar, workspace switcher, theme, user menu): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/shell/AppShell.tsx
- Sign-in gate ("for convenience"): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/auth/AuthGate.tsx
- Safe `next` path after sign-in: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/auth/nextPath.ts
- Sign-out clears saved AI keys: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/auth/signOut.ts
- First workspace: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/workspaces/FirstWorkspace.tsx
- Workspace page (admin and member roles): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/workspaces/WorkspacePage.tsx
- Editor shell (lazy ChatPanel, preview, collapsed tree/elements, Generate, Send email): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/Main.tsx
- Send email dialog (delivery not configured): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/SendEmailModal/SendEmailModal.tsx
- Templates list: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/templates/TemplatesPage.tsx
- Sent emails log: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/sent/SentEmailsPage.tsx
- API client (`withCredentials`, template-scoped routes, auth and workspace routes): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/api/main.ts, https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/api/main.types.ts
- OpenAPI copy and generated types: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/api/openapi.json, https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/api/openapi.types.ts, https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/api/openapi.types.test.ts
- OpenAPI download script: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/scripts/pull-openapi.mjs
- API URL helper: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/api/apiUrl.ts
- React Query client (retry rules, no refetch on focus) and tree hooks: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/queries/queryClient.ts, https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/queries/tree.ts
- Client-side renderer (sync warning, replacer function): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/Preview/renderTemplate.ts
- Shared sandboxed frame (`sandbox=""`, opaque origin, "Do not add `allow-scripts` or `allow-same-origin`"): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/Preview/EmailFrame.tsx
- Preview: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/Preview/Preview.tsx
- Shared node builders: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/TemplateTree/nodeBuilders.ts
- Loose `TemplateTree` type: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/types/index.ts
- Unused `treeDataElements.ts`: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/TemplateTree/treeDataElements.ts
- Agent loop, `BASE_PROMPT`, `MAX_STEPS = 12`, Spanish-reply comment, `buildSystemPrompt`: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/ai/agent.ts
- Tools (`FULL_VALUE_LIMIT = 20_000`, 15 tools, `templateId`, `freePlaceholders`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/ai/tools.ts
- `compose_blocks` helper: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/ai/compose.ts
- Key storage (`memory` / `session` / `local`, `llazyemail.ai.key.`, `clearAllApiKeys`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/ai/keyStore.ts
- Providers (default models `gemini-flash-latest`, `gpt-6.1-terra`, `claude-sonnet-5-5`; 60 s timeout; Anthropic browser header): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/ai/providers.ts
- Provider origins (kept separate for the proxy): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/ai/providerOrigins.ts
- Chat panel (plain-text rendering, confirm, timeout / 429 copy): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/editor/Main/Chat/ChatPanel.tsx
- CSP builder (nonce, connect-src, preview `https:` exception, exfiltration note): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/src/security/contentSecurityPolicy.ts
- Next.js 16 proxy (nonce, `X-Forwarded-*`, `Accept-CH` for the system theme): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/proxy.ts
- Next config (`output: "standalone"`, `allowedDevOrigins: ["127.0.0.1"]`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/next.config.js
- Dockerfile (Node 24, multi-stage, standalone server, runs as `node`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/Dockerfile
- Dev Container (still `javascript-node:20`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/.devcontainer/devcontainer.json
- Dev Container doc (says the config uses `typescript-node:5-24-bookworm`): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/docs/devcontainer.md
- Deployment research ("Static export (CloudFront + S3) is not possible", same-site cookie note): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/docs/deployment.md
- Agent guides: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/AGENTS.md, https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/docs/AI_AGENT.md
- CI workflows (Node from `.nvmrc` = 24): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/.github/workflows/ci.yml, https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/.github/workflows/test.yml, https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/.github/workflows/e2e.yml
- Playwright config (dev server at `127.0.0.1:3000`) and e2e backend mocks (signed-in user, workspace): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/playwright.config.ts, https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/e2e/backend.ts
- Assistant e2e (key goes to Gemini only): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/e2e/ai-assistant.spec.ts
- Compose-from-text e2e (library-only save, prompt-injection sentence in the pasted issue): https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/e2e/compose-from-text.spec.ts
- CSP e2e: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/e2e/csp.spec.ts
- Auth e2e: https://github.com/LLazyEmail/email-template-editor-reactjs/blob/master/e2e/auth.spec.ts
- Backend README (Node 24, Postgres + Drizzle, accounts and access, session cookie, sample data): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/README.md
- Backend OpenAPI contract (v4.0.0): https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/openapi.json
- Backend renderer to stay in sync with: https://github.com/LLazyEmail/email-template-editor-nodejs/blob/main/src/modules/generate/generate-html.ts

## Pull requests and issues

Frontend, merged (48 PRs). Listed up to the first snapshot:

- #13 Fix/ci axios jest: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/13
- #14 Add Node 20 and Node 22 to CI matrix: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/14
- #15 Feat/migrate to nextjs vitest (Arthur; unused `server.js` already listed as a follow-up): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/15
- #16 Docs/ai agent guide: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/16
- #21 Drop tests from CI so the workflow only installs and builds: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/21
- #22 Ci/add test workflow: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/22
- #24 Add Dev Container for Node 20: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/24
- #25 Add deployment research for CloudFront and other hosts: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/25
- #26 Feat/playwright e2e (Arthur): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/26
- #27 Add Claude skills for testing, deployment, and editor conventions: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/27
- #28 Add renovate.json: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/28
- #30 add real screens: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/30
- #31 node-22: https://github.com/LLazyEmail/email-template-editor-reactjs/pull/31
- #32 Switch API client to the new REST backend routes (Vadim): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/32
- #33 Extract tree node builders into a shared module (Vadim): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/33
- #34 Add an AI assistant that edits the template (bring your own key) (Vadim, 11 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/34
- #35 Add a nonce-based Content-Security-Policy (Vadim, 12 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/35
- #36 Add a live email preview next to the template tree (Vadim, 13 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/36
- #37 Make the AI assistant the main panel, next to the preview (Vadim, 13 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/37
- #38 Let the assistant build an email from pasted text (Vadim, 13 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/38
- #39 Upgrade all packages to latest (Next 16, React 19, antd 6, Vitest 5, TS 7) (Vadim, 16 November 2026, 21:29 Kyiv time): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/39
- #40 Replace README screenshots with the current editor (Vadim, 16 November 2026, 22:07 Kyiv time; uses cleaned sample data from backend #3): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/40

Merged after the first snapshot:

- #42 Remove Create React App leftovers and update agent docs (17 November 2026; also `private: true` and the deployment doc): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/42
- #43 Add ESLint and Prettier, move to TypeScript 6 (17 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/43
- #44 Add shared Claude Code settings, format-and-lint hook and MCP servers (17 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/44
- #45 Move to Node 24, tighten CI and build a standalone Docker image (18 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/45
- #46 Add coverage thresholds and tests for the untested editor parts (18 November 2026; 69 → 93 tests): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/46
- #47 Add PR template, issue forms and CODEOWNERS (18 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/47
- #49 Make console.log a lint error (18 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/49
- #50 Ignore extension-added attributes on `<body>` during hydration (19 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/50
- #51 Replace deprecated antd List with Listy in the element list (19 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/51
- #52 Show failed backend calls instead of dropping them (23 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/52
- #53 Generate API types from the backend's OpenAPI contract (23 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/53
- #54 Update AI model suggestions to current provider lists (24 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/54
- #56 Replace a saved OpenAI model that has been shut down (24 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/56
- #60 Add a sidebar and a System / Light / Dark theme (26 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/60
- #61 Refresh README screenshots and show the dark theme (26 November 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/61
- #63 Support multiple templates, a templates list and a sent emails log (1 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/63
- #64 Refresh README screenshots for templates and the sent emails log (1 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/64
- #65 Document the reviewer subagent (9 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/65
- #66–#70 dependency updates (dev tooling, Next.js 16.5.1, antd 6.7.3 and axios 1.22.0, AI SDK 7.1.5, jest-dom 8.0.0; 10–17 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/70
- #55 Add unit tests for API error edges and Antd form components (17 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/55
- #78 Load and change data through React Query (20 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/78
- #79 Add sign-in and workspaces (23 December 2026, `master` = `994e05b`): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/79

Frontend, open draft pull requests (29 December 2026):

- #72 fix(template-tree): notify the user when AddElementForm cannot load elements (fixes #59; conflicting, the `useEffect` it patches was removed by #78): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/72
- #73 test(ai): cover provider request timeout and createModel (conflicting only in `vitest.config.mts` thresholds): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/73
- #74 test(ai): cover editor tool edge cases and element tools (mergeable): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/74
- #75 test(template-tree): cover missing element, element nodes and modal cancel (GitHub: mergeable/clean; merged locally onto `994e05b`: `npm run typecheck` fails with `Property 'treeData' does not exist on type 'IntrinsicAttributes & TemplateTreeProps'`, and 9 tests fail, 223 pass): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/75
- #76 test(chat): cover ChatPanel confirm, stop, clear, keyboard and settings (mergeable): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/76
- #77 docs: architecture overview; tests for tree edit form and root form edge cases (mergeable): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/77
- #80 docs: add next-cycle execution plan (audit of #72–#77; notes no auto-rebase workflow and no CI check of `openapi.json` against the backend): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/80
- #81 ci: add auto-rebase workflow (calls `LLazyEmail/pr-rebase/.github/workflows/reusable-auto-rebase.yml@d21107a8e832694916967900df1aedb041fa0e50`, v1.0.0): https://github.com/LLazyEmail/email-template-editor-reactjs/pull/81

Frontend issues:

- #2 Release 1.0.0 (open since 19 April 2023): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/2
- #4 Use library for highlight html code in value field (open): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/4
- #5 install react router (closed 5 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/5
- #6 maybe to use postgres or mysql instead of lowdb? (open, although the backend now stores data in Postgres): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/6
- #7 Find out how to run in docker for development (open): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/7
- #17 add screenshots (closed 5 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/17
- #23 upgrade depdndencies (closed 5 December 2026): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/23
- #41 Follow-ups from the how-it-works article (content-marketing #112) (open): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/41
- #58 Cover the AI chat, tools and tree actions, then raise coverage thresholds (open): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/58
- #59 Add-node form hides a failed elements request (open): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/59
- #62 do we need to explore it? (open): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/62
- #71 add mcp (open): https://github.com/LLazyEmail/email-template-editor-reactjs/issues/71

Backend:

- #2 Rewrite API on Express 5 + TypeScript with layered architecture (merged 11 November 2026, 15:17 Kyiv time): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/2
- #3 Make the sample data in db.json valid (merged 19 November 2026): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/3
- #7 Support multiple templates and log sent emails (merged 1 December 2026): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/7
- #13 Store templates in Postgres (Drizzle) instead of db.json (merged 20 December 2026): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/13
- #14 Add accounts and workspaces (API v4) (merged 23 December 2026): https://github.com/LLazyEmail/email-template-editor-nodejs/pull/14

## Runs

Green checks on `master` after #79 (23 December 2026, 17:37 Kyiv time):

- CI (build, 46 s; docker, 64 s): https://github.com/LLazyEmail/email-template-editor-reactjs/actions/runs/51370955215
- Tests (66 s): https://github.com/LLazyEmail/email-template-editor-reactjs/actions/runs/51370955142
- E2E (2 m 39 s): https://github.com/LLazyEmail/email-template-editor-reactjs/actions/runs/51370955221

## Local checks (29 December 2026, `994e05b`, Node 24.24.0)

- `npm ci`, `npm run lint`, `npm run typecheck`, `npm run format:check`: pass
- `npm run test:coverage`: 32 files, 223 tests passed
- #75 merged onto `994e05b` locally: typecheck fails, 9 tests fail
