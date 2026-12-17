import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },
  css: ["~/assets/css/main.css"],
  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxtjs/color-mode",
    "@vueuse/nuxt",
    "@nuxtjs/seo",
    "@nuxt/icon",
    "@nuxtjs/i18n",
    "@nuxt/a11y",
    "reka-ui/nuxt",
  ],
  site: {
    // eslint-disable-next-line node/no-process-env
    url: process.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
    name: "Nuxt Starter",
    description: "A minimal Nuxt starter with Tailwind, ESlint, and more",
    defaultLocale: "en",
  },
  // @nuxtjs/seo 6 turns these on by default. aiReady publishes llms.txt, Markdown
  // copies of pages and an AI opt-in in robots.txt; skewProtection keeps old build assets.
  aiReady: false,
  skewProtection: false,
  // No page defines an OG image. To use them, remove `enabled` and install a renderer
  // (`@resvg/resvg-js` for satori).
  ogImage: {
    enabled: false,
    zeroRuntime: true,
  },
  fonts: {
    providers: {
      fontshare: false,
    },
  },
  icon: {
    mode: "css",
    cssLayer: "base",
  },
  a11y: {
    enabled: true,
    defaultHighlight: false,
    logIssues: true,
    axe: {
      options: {},
      runOptions: {
        runOnly: ["wcag2a"],
      },
    },
  },
  i18n: {
    locales: [
      { code: "de", language: "de-CH", file: "de.json" },
      { code: "fr", language: "fr-CH", file: "fr.json" },
      { code: "it", language: "it-CH", file: "it.json" },
      { code: "en", language: "en-US", file: "en.json" },
    ],
    defaultLocale: "en",
    strategy: "prefix_except_default",
  },
  runtimeConfig: {
    // Server-only keys (NUXT_API_SECRET)
    apiSecret: "",
    // Public keys exposed to client (NUXT_PUBLIC_*)
    public: {
      siteUrl: "http://localhost:3000",
    },
  },
  colorMode: {
    classSuffix: "",
  },
  vite: {
    optimizeDeps: {
      include: [
        "reka-ui",
      ],
    },
    plugins: [
      tailwindcss(),
    ],
  },
  eslint: {
    config: {
      standalone: false,
    },
  },
});
