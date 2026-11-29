# LI — LinkedIn Content Machine

How the machine works, in plain terms.

## The idea

Every LinkedIn post lives in its own folder. The folder moves as the post moves through the pipeline. You always know where a post is by where the folder sits.

## Pipeline

```
images/ (dump)  →  posts/ (active work)  →  <Month>/ (scheduled)  →  archive/<Month>/ (published)
```

| Stage | Folder | Status | What it means |
|-------|--------|--------|----------------|
| Raw photos | `images/` | — | Unsorted dump. Pick from here. |
| Active work | `posts/` | draft / idea / ready | Still writing or polishing. |
| Queued | `<Month>/` (e.g. `November/`) | scheduled | In the scheduler. No live link yet. |
| Done | `archive/<Month>/` | published | Live on LinkedIn. Has a link. |

## Where to look

- **What am I working on?** → `posts/`
- **What is queued this month?** → `November/` (or the current month folder)
- **What already went live?** → `archive/November/`
- **Live links** → `published.md`
- **Queued list** → `scheduled.md`

## One post folder

```
<folder>/
  post.md      # text + frontmatter
  images/      # photos for this post
  README.md    # optional preview
```

Frontmatter:

```yaml
status: draft | scheduled | published
live_url:    # empty until published
```

## Rules that keep this working

1. One post = one folder. Never combine posts in one file.
2. Images for a post live in that post's `images/` folder.
3. When a post is scheduled, move the folder into the month folder and add a row to `scheduled.md`.
4. When a post goes live, move the folder into `archive/<Month>/`, set the live link, and add a row to `published.md`.
5. Do not leave published or scheduled posts inside `posts/`. That folder is only for active work.
6. Never delete content. Move it.

## Guides

- [guides/skill-mark-published.md](guides/skill-mark-published.md) — mark as scheduled or published
- [guides/skill-move-processed-posts.md](guides/skill-move-processed-posts.md) — move processed posts into month / archive
- [guides/skill-rewrite-first-person.md](guides/skill-rewrite-first-person.md) — rewrite in first person
- [guides/single-post-organization.md](guides/single-post-organization.md) — folder layout rule

## Planning

- [planning/next.md](planning/next.md) — what to work on right now
- [planning/queue.md](planning/queue.md) — ordered list of posts
- [attack-plan.md](attack-plan.md) — next 3 posts to finish
