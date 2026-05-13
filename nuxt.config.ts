import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["./app/assets/css/main.css"],
  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxtjs/color-mode",
    "@vueuse/nuxt",
    "@nuxtjs/seo",
    "@nuxt/icon",
  ],
  site: {
    // eslint-disable-next-line node/no-process-env
    url: process.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
    name: "Nuxt Starter",
    description: "A minimal Nuxt starter with Tailwind, ESlint, and more",
    defaultLocale: "en",
  },
  ogImage: {
    zeroRuntime: true,
  },
  icon: {
    mode: "css",
    cssLayer: "base",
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
    plugins: [tailwindcss()],
  },
  eslint: {
    config: {
      standalone: false,
    },
  },
});
