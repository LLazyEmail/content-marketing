---
name: move-processed-posts
description: Use this skill whenever the user wants to move published or scheduled posts out of the active posts folder into archive or a month folder. Triggers include "move published to archive", "move scheduled to November", "archive processed posts", or "set up the next month". Always follow the exact steps below.
---

# Move processed posts out of the active posts folder

Follow these steps exactly. Do not invent shortcuts.

## Goal

Keep `LI/posts/` for work still in progress (draft / idea / ready).  
Move finished work into month folders so it is easy to see what is published and what is queued.

## Layout

```
LI/posts/                  # active work only (draft, idea, ready)
LI/<Month>/                # scheduled for that month (e.g. November/)
LI/archive/<Month>/        # published in that month (e.g. archive/November/)
LI/published.md            # live links for published posts
LI/scheduled.md            # tracker for scheduled posts
```

## Input required

- Which month (e.g. `November`)
- Which posts are published (status: published, or listed in published.md)
- Which posts are scheduled (status: scheduled, or listed in scheduled.md)

## Steps

1. **Create a feature branch**  
   Name: `featured/archive-<month>`.

2. **Move published posts**  
   For each post with `status: published`:
   - `git mv LI/posts/<folder> LI/archive/<Month>/<folder>`
   - Update the path in `LI/published.md` to `archive/<Month>/<folder>/`

3. **Move scheduled posts**  
   For each post with `status: scheduled`:
   - `git mv LI/posts/<folder> LI/<Month>/<folder>`
   - Update the path in `LI/scheduled.md` to `<Month>/<folder>/`

4. **Add a README**  
   In `LI/archive/<Month>/README.md` and `LI/<Month>/README.md`, list the folders moved there.

5. **Do not change frontmatter status**  
   Published stays published. Scheduled stays scheduled.

6. **Open a pull request**  
   Title: `chore: move <Month> published and scheduled posts`  
   Body: list the folders moved into archive and into the month folder.

## Rules

- Never leave published or scheduled posts inside `LI/posts/`.
- Never delete posts — only move them.
- Keep all changes inside the `LI/` folder.
- Next month, create a new folder (e.g. `December/`) and `archive/December/`. Do not mix months.
- Active drafts stay in `LI/posts/`.

## Example

User: "move processed posts into archive and November"

Result:
- Published posts → `LI/archive/November/`
- Scheduled posts → `LI/November/`
- `published.md` and `scheduled.md` paths updated
- READMEs added
- PR opened
