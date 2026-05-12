# Project: Nuxt Starter

Minimal Nuxt 4 starter with batteries-included tooling.

## Tech Stack

- **Framework:** Nuxt 4, Vue 3, TypeScript
- **Styling:** Tailwind CSS 4 (Vite plugin), tailwind-merge
- **Linting:** ESLint (antfu config) + Prettier (via eslint-plugin-format) + vuejs-accessibility
- **Testing:** Vitest + @nuxt/test-utils
- **Git hooks:** Husky + lint-staged

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm lint` / `pnpm lint:fix` — lint / auto-fix
- `pnpm typecheck` — run type checking
- `pnpm test` — run tests
- `pnpm test:run` — run tests once (CI)

## Project Structure

```
app/
  components/    # Auto-imported Vue components (PascalCase: AppHeader.vue)
  composables/   # Auto-imported composables (camelCase: useFoo.ts)
  layouts/       # Layout components
  pages/         # File-based routing
  utils/         # Auto-imported utility functions
  assets/css/    # Tailwind entry point
  error.vue      # Error page
  app.vue        # Root component (SEO defaults here)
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

## Testing

Tests use `@nuxt/test-utils` which boots a real Nuxt server. See `tests/` for examples.
