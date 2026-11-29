---
name: list-needs-text
description: Use this skill whenever the user wants a list of posts that still need proper text. Triggers include "which posts need text", "list stubs", "attack list", "posts without a story", or "what is left to write". Always follow the exact steps below.
---

# List posts that need text

Follow these steps exactly. Do not invent shortcuts.

## Goal

Produce a single list of active posts in `LI/posts/` that do not have a proper story yet, so the user can attack them without opening every folder.

## What counts as "needs text"

A post needs text when any of these is true:

- The body contains `Story to be written`, `TODO`, `TBD`, or `stub`
- The body (excluding frontmatter and the Images section) has fewer than 40 words
- There is no `post.md`

## Steps

1. **Scan `LI/posts/`**  
   For each folder, read `post.md` (skip `README.md`).

2. **Classify**  
   - Count words in the body after removing frontmatter and the `## Images` section.  
   - Mark as `needs text` if it matches the rules above.  
   - Also note the image count in `images/`.

3. **Write or update `LI/needs-text.md`**  
   A table:

   ```markdown
   | Folder | Images | Status | Title |
   |--------|--------|--------|-------|
   | [28-morning](posts/28-morning/) | 4 | draft | Post 28-morning |
   ```

4. **Open or update a GitHub issue**  
   Title: `posts that need text`  
   Body: the same table, plus a count.  
   Assign the issue to the repo owner.

5. **Do not change the posts themselves**  
   This skill only lists. Writing the text is a separate step.

## Rules

- Only scan `LI/posts/`. Published and scheduled posts live elsewhere and are already done.
- Keep all changes inside the `LI/` folder.
- Refresh the list after a batch of posts is written so finished ones drop off.
- Prefer this list over opening folders one by one.

## Example

User: "which posts still need text"

Result:
- `LI/needs-text.md` updated with the current stubs
- Issue opened or updated with the same list
