// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://mibienpan.me",
  output: "static",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
  vite: { plugins: [tailwindcss()] },
});
