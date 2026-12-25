# AGENTS.md

Website for the **Old Anandians Engineers Guild (OAEG)** ([www.oaeg.lk](https://www.oaeg.lk)).

- Missing `.env.local` credentials (`FB_PAGE_ACCESS_TOKEN`, `BLOGGER_*`, `EMAIL_*`) degrade gracefully to empty lists or an unconfigured error state rather than throwing — check `.env.local` first when debugging empty gallery/blog/project pages locally.
- All repo conventions, boundaries, types, lints, and tests are enforced statically via `npm run check:conventions`, `npm run typecheck`, `npm run lint`, and `npm test`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
