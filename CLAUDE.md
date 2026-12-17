# Project: Nuxt Starter

Minimal Nuxt 4 starter with batteries-included tooling.

## Tech Stack

- **Framework:** Nuxt 4, Vue 3, TypeScript
- **Styling:** Tailwind CSS 4 (Vite plugin), tailwind-merge
- **Linting:** ESLint (antfu config) + Prettier (via eslint-plugin-format) + vuejs-accessibility
- **Testing:** Vitest + @nuxt/test-utils
- **i18n:** @nuxtjs/i18n — Swiss locales (de, fr, it, en), prefix_except_default strategy
- **SEO:** @nuxtjs/seo — site metadata, OG image (satori, off until a page uses it), robots.txt
- **Icons:** @nuxt/icon — Lucide icon set, CSS mode
- **Git hooks:** Husky + lint-staged
- **CI:** GitHub Actions (lint, typecheck, test)

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm lint` / `pnpm lint:fix` — lint / auto-fix
- `pnpm typecheck` — check types twice: `vue-tsc` on TypeScript 6 (includes `.vue` files), then `tsc` on TypeScript 7 (`.ts` files only). `typescript` is an alias for 6 because `vue-tsc` and typescript-eslint do not support 7 yet; TypeScript 7 is `@typescript/native`
- `pnpm test` — run tests
- `pnpm test:run` — run tests once (CI)

## Project Structure

```
app/
  components/    # Auto-imported Vue components (PascalCase: AppHeader.vue)
  composables/   # Auto-imported composables (camelCase: useFoo.ts)
  layouts/       # Layout components
  pages/         # File-based routing
  utils/         # Auto-imported utility functions (cn.ts, etc.)
  assets/css/    # Tailwind entry point
  error.vue      # Error page
  app.vue        # Root component (SEO defaults here)
i18n/
  locales/       # Translation JSON files (de.json, fr.json, it.json, en.json)
server/
  api/           # API routes (auto-mapped to /api/*)
  utils/         # Server-only utilities
tests/           # Vitest test files
```

## Conventions

- Double quotes, semicolons, 2-space indent (enforced by ESLint)
- `type` over `interface` for TypeScript definitions
- Filenames: kebab-case (pages, utils), camelCase (composables), PascalCase (components)
- Use `<script setup lang="ts">` in all Vue components
- Env vars: `NUXT_*` for server-only, `NUXT_PUBLIC_*` for client-exposed (see .env.example)
- Access env vars via `useRuntimeConfig()`, never `process.env` directly (enforced by `node/no-process-env` rule)
- Dark mode: use Tailwind `dark:` variant, managed by @nuxtjs/color-mode
- i18n: use `const { t } = useI18n()` in `<script setup>`, then `t("key")` in templates (no global `$t`)
- i18n: default locale is `en` (no URL prefix), other locales get `/de/`, `/fr/`, `/it/` prefix
- i18n: locale files in `i18n/locales/`, use nested keys (e.g., `common.goHome`)
- Use `NuxtLinkLocale` for navigation links (auto-prefixes current locale)
- Icons: use `<Icon name="lucide:icon-name" />` component

## Testing

Tests use `@nuxt/test-utils` which boots a real Nuxt server. See `tests/` for examples.

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in `gmagnenat/my-nuxt-starter`, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
