// frontend/nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },

  modules: ["@nuxtjs/strapi", "@nuxtjs/tailwindcss", "@nuxtjs/google-fonts"],

  strapi: {
    url: process.env.STRAPI_URL || "http://localhost:1337",
    prefix: "/api",
    version: "v4",
    cookie: {},
    cookieName: "strapi_jwt",
  },

  googleFonts: {
    families: {
      Inter: [300, 400, 500, 600, 700],
      "Plus+Jakarta+Sans": [400, 600, 700],
    },
  },

  runtimeConfig: {
    public: {
      strapiUrl: process.env.STRAPI_URL || "http://localhost:1337",
    },
  },
});
