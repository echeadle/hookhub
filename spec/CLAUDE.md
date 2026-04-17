# HookHub

A browsable gallery of open-source Claude Code hooks. Users land on the home page, filter by category, and click through to GitHub repos.

> Stack, commands, and the Next.js 16 caveat are covered in the top-level `CLAUDE.md`. This file is HookHub-specific guidance.

## What is a "hook"?

A Claude Code hook is a user-configured action (shell command, HTTP endpoint, or LLM prompt) that fires at lifecycle events like `PreToolUse`, `PostToolUse`, or `Stop` during a Claude Code session. See `docs.claude.com/en/docs/claude-code/hooks` for the full model. HookHub is a directory of such hooks published as open source on GitHub — it does not execute or install them.

## Architecture

Static, client-rendered. No backend, no API routes, no database — the hook catalog is a TypeScript array shipped with the bundle.

```
app/
  data/hooks.ts            ← source of truth for the catalog
  components/
    HookCard.tsx           ← one card (server component)
    CategoryFilter.tsx     ← pill bar ("use client")
  page.tsx                 ← "use client" — holds activeCategory state, renders grid
  layout.tsx               ← root layout, fonts, metadata
spec/
  CLAUDE.md                ← this file
  mvp-spec.md              ← original MVP scope doc
```

Path alias `@/*` → repo root. Import data as `@/app/data/hooks`.

## Hook data model

```ts
type Hook = {
  id: string;              // slug, unique; used as React key
  name: string;
  category: HookCategory;
  description: string;     // 1–2 sentences; rendered with 2-line clamp
  repoUrl: string;         // external GitHub URL
  author?: string;         // GitHub username or org, rendered as @handle
};

type HookCategory =
  | "security" | "quality" | "notifications"
  | "workflow" | "observability" | "other";
```

## How to add a new hook

1. Append a new entry to the `hooks` array in `app/data/hooks.ts`.
2. Use a stable, kebab-case `id` — it's the React key.
3. Pick one of the existing categories. Don't add new categories without also updating:
   - `HookCategory` union in `app/data/hooks.ts`
   - `categoryStyles` map in `app/components/HookCard.tsx` (badge color)
   - `options` array in `app/components/CategoryFilter.tsx` (pill label)

## How to add a new category

Touch all three files listed above in the same change. Badge colors follow the Tailwind 100/700 (light) and 900/40 + 300 (dark) pattern — mirror an existing entry.

## Styling conventions

- Dark mode is driven by the `dark:` variant; the layout is dark-mode-ready.
- Cards: rounded-xl, border, hover:shadow-md. Keep it minimal.

## Out of scope (MVP)

No backend, no search, no submission form, no pagination, no auth, no hook detail pages. If a feature request doesn't fit the static-catalog model, flag it before building — see `spec/mvp-spec.md` for original scope rationale.
