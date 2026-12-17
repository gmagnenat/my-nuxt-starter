# Nuxt Starter

A minimal, opinionated Nuxt 4 starter with batteries-included tooling.

## What's Included

- **Nuxt 4** with Vue 3 and TypeScript
- **Tailwind CSS 4** (Vite plugin) with dark mode support
- **ESLint** — [antfu config](https://github.com/antfu/eslint-config) with Prettier formatting, a11y checks
- **Husky + lint-staged** — pre-commit hooks run ESLint and Prettier on staged files
- **Vitest** — configured with `@nuxt/test-utils` and happy-dom
- **Nuxt Modules** — color-mode, fonts, image, icon, vueuse, seo, i18n
- **i18n** — Swiss locales (de, fr, it, en) with `@nuxtjs/i18n`, prefix routing, locale switcher
- **SEO** — `@nuxtjs/seo` with site metadata, OG image (satori, off by default), robots.txt
- **Icons** — `@nuxt/icon` with Lucide icon set (CSS mode)
- **CI** — GitHub Actions workflow (lint, typecheck, test)

## Getting Started

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Scripts

| Command              | Description              |
| -------------------- | ------------------------ |
| `pnpm dev`           | Start dev server         |
| `pnpm build`         | Production build         |
| `pnpm preview`       | Preview production build |
| `pnpm lint`          | Lint all files           |
| `pnpm lint:fix`      | Lint and auto-fix        |
| `pnpm typecheck`     | Run type checking        |
| `pnpm test`          | Run tests (watch mode)   |
| `pnpm test:run`      | Run tests once           |
| `pnpm test:coverage` | Run tests with coverage  |

## Project Structure

```
app/
  components/    # Auto-imported (PascalCase: AppHeader.vue)
  composables/   # Auto-imported (camelCase: useFoo.ts)
  layouts/       # Layout components
  pages/         # File-based routing
  utils/         # Auto-imported utilities (cn.ts, etc.)
  error.vue      # Error page
  app.vue        # Root component
i18n/
  locales/       # Translation JSON files (de, fr, it, en)
server/
  api/           # API routes → /api/*
  utils/         # Server-only utilities
tests/           # Vitest test files
```

## Environment Variables

Copy `.env.example` to `.env` and fill in the values.

- `NUXT_*` — server-only, accessed via `useRuntimeConfig()`
- `NUXT_PUBLIC_*` — exposed to client, accessed via `useRuntimeConfig().public`

See the [Nuxt runtime config docs](https://nuxt.com/docs/guide/going-further/runtime-config) for details.
