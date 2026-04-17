# HookHub — MVP Spec (historical)

> This document captures the original scope decisions for the HookHub MVP.
> It is preserved as a historical reference. For current architecture and
> how-to-extend guidance, see `CLAUDE.md` in this directory.

## Context

HookHub is a browsable gallery of open-source Claude Code hooks. Claude Code hooks are shell commands, HTTP endpoints, or LLM prompts that fire at lifecycle events (PreToolUse, PostToolUse, Stop, etc.) during a Claude Code session. The open-source community has already begun publishing hook collections on GitHub. HookHub surfaces those hooks so developers can discover, browse, and link out to them.

The MVP goal is display-only: no auth, no submissions, no search — just a clean grid of hooks sourced from a static data file.

---

## Hook Data Model

```ts
type Hook = {
  id: string;              // slug, e.g. "file-guard"
  name: string;            // display name, e.g. "File Guard"
  category: HookCategory;  // see below
  description: string;     // 1–2 sentence summary
  repoUrl: string;         // link to GitHub repo
  author?: string;         // GitHub username or org
};

type HookCategory =
  | "security"
  | "quality"
  | "notifications"
  | "workflow"
  | "observability"
  | "other";
```

---

## Seed Data Sources (MVP)

- `disler/claude-code-hooks-mastery` — full lifecycle coverage
- `karanb192/claude-code-hooks` — copy-paste-ready hooks
- `carlrannaberg/claudekit` — file-guard hooks
- `johnlindquist/claude-hooks` — TypeScript hooks
- `hesreallyhim/awesome-claude-code` — curated list

---

## Pages & Components (MVP)

### `/` — Home (grid view)

- **Header**: Site name "HookHub", tagline "Discover open-source Claude Code hooks"
- **Category filter bar**: horizontal pill buttons — All | Security | Quality | Notifications | Workflow | Observability | Other
- **Hook grid**: responsive CSS grid (1 col mobile → 2 col tablet → 3 col desktop)
- Each **HookCard** shows name, category badge, 2-line description, author, "View Repo →" link

### No other pages for MVP.

---

## Constraints & Non-Goals (MVP)

- No backend / API routes — all data is static in `hooks.ts`
- No search — category filter only
- No hook submission form
- No pagination — render all hooks (≤50 for MVP)
- No auth

---

## Verification Checklist (MVP acceptance)

1. `npm run dev` — grid renders at localhost:3000
2. Click each category pill — grid filters correctly
3. Click "View Repo →" on a card — GitHub link opens
4. `npm run build` — no TypeScript or lint errors
5. Resize browser — 1/2/3 column layout at mobile/tablet/desktop
