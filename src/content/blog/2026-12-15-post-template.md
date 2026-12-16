---
title: Post template (draft, never published)
description: Copy this file to start a post. Drafts show in `npm run dev` only.
date: 2026-12-15
tags: [ece]
draft: true
# cover: ./images/my-photo.jpg   # optional, path relative to this file
# coverAlt: What the photo shows
---

Write in plain Markdown. A few things that work:

## Headings

Use `##` and `###`. The title above already is the `#`.

## Images

Put images next to the post (for example in `src/content/blog/images/`) and link them
with a relative path. Astro resizes them at build time.

```md
![Alt text describing the image](./images/example.jpg)
```

## Code

```python
import numpy as np
f = np.fft.rfftfreq(1024, d=1/48_000)
```

> Quotes look like this.

Tags must be one of: life, music, photography, ece, ai, academics, projects
(edit the list in `src/content.config.ts`).
