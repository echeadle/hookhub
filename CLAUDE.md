# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important: Next.js Version Warning

This project uses Next.js 16 — APIs, conventions, and file structure may differ significantly from training data. **Read the relevant guide in `node_modules/next/dist/docs/` before writing any code.** Heed deprecation notices.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint (flat config, ESLint 9)
```

No test framework is configured.

## Stack

- **Next.js 16** with App Router (`app/` directory)
- **React 19**
- **TypeScript 5** (strict mode, path alias `@/*` → repo root)
- **Tailwind CSS 4**

## Architecture

Single Next.js App Router project. All source lives under `app/`:
- `layout.tsx` — root layout (fonts, metadata)
- `page.tsx` — home page
- `globals.css` — Tailwind base styles

No API routes, backend, or database are configured yet. This is a freshly bootstrapped `create-next-app` project.
