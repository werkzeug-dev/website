import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "werkzeug-dev",
    compatibilityDate: "2026-12-17",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    domains: ["werkzeug.dev"],
  },
});
