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
  ],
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
