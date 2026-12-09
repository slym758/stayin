<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Stayin project rules

- Read README.md first: architecture, tool folder contract and how to add a tool.
- Every tool lives in `src/tools/<category>/<id>/` with `meta.ts` (plain data), optional `run.ts`, and `ui.tsx`.
- Never edit `src/tools/*.generated.ts`; run `npm run gen`.
- All user-facing text exists in both `tr` and `en`. Turkish is the source dictionary.
- The site is a static export: no server features (server actions, cookies, proxy, rewrites).
- Run `npm run check` and `npm run build` before calling work done.
