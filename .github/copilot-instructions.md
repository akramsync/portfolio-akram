<!-- Copilot instructions for AI coding agents working on this repo -->
# Copilot Guidance — Portfolio (Next.js + TypeScript)

Purpose
- Help AI agents become productive quickly in this monorepo-style personal portfolio.

Big picture
- This is a Next.js 16 App Router site implemented under `src/app`. The app layout is in [src/app/layout.tsx](src/app/layout.tsx#L1) which wraps `ThemeProvider`, `SmoothScroll`, `Navbar`, and `Footer`.
- The site is a single-page composed of section components: `src/app/page.tsx` imports sub-pages (e.g., `about`, `experience`, `projects`) and renders them in sequence.
- Default behavior: files without `"use client"` are server components; many UI bits are client components (look for `"use client"` at file top).

Key files & patterns
- Entry & layout: [src/app/layout.tsx](src/app/layout.tsx#L1) — global wrappers, `Toaster`, and theme provider.
- Home composition: [src/app/page.tsx](src/app/page.tsx#L1) — to add a new site section, create `src/app/<section>/page.tsx` and import it here (or make it a route if you want its own URL).
- Components: `src/components/*` — most use client runtime; check for `"use client"`.
- Utilities: `src/Utils/printConsoleSignature.ts` prints a console banner on client mount.
- Static assets: served from `public/` (e.g., `public/documents/...` — resume download is wired in `Navbar.tsx`).
- Path alias: imports use `@/*` mapped to `./src/*` (see `tsconfig.json`).

Build / run / lint
- Dev: `npm run dev` (Next dev server).
- Build: `npm run build` and `npm run start` for production.
- Lint: `npm run lint` (configured via `eslint.config.mjs`).

Libraries & integrations to be aware of
- UI/animation: `framer-motion`, `lucide-react` (icons).
- Smooth scrolling: `lenis` (used inside `SmoothScroll` wrapper component).
- Theme handling: `next-themes` (defaultTheme `dark` set in `layout.tsx`).
- Toaster: `sonner` added in layout for notifications.
- Contact / forms: README mentions `Web3Forms` — check `src/app/contact/page.tsx` for exact integration details.

Agent-specific rules
- Respect client vs server boundaries: avoid adding `window`/`document` usages into server components — put them in client components with `"use client"`.
- When adding assets (images, PDFs), place them in `public/` and link with absolute paths (e.g., `/documents/...`) as existing code does.
- Reuse existing UI patterns: prefer `framer-motion` wrappers for animated entries and the Tailwind utility classes defined in `src/app/globals.css`.
- Use `@/*` imports for new files to match project conventions.

Examples
- Add a new section: create `src/app/awards/page.tsx` exporting a React component; then import and add `<AwardsPage />` to [src/app/page.tsx](src/app/page.tsx#L1) to include it in the single-page flow.
- Use toaster: call `toast('message')` from components rendered inside `ThemeProvider` (Toaster is added in `layout.tsx`).

What I did
- Created this guidance to help AI copilots make targeted, low-risk edits. If more examples or CI/deploy notes are needed, ask and I will extend this file.
