# AGENTS.md

Website for the **Old Anandians Engineers Guild (OAEG)** ([www.oaeg.lk](https://www.oaeg.lk)).

- Missing `.env.local` credentials (`FB_PAGE_ACCESS_TOKEN`, `BLOGGER_*`, `EMAIL_*`) degrade gracefully to empty lists or an unconfigured error state rather than throwing — check `.env.local` first when debugging empty gallery/blog/project pages locally.
- All repo conventions, boundaries, types, lints, and tests are enforced statically via `npm run check:conventions`, `npm run typecheck`, `npm run lint`, and `npm test`.
