import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://scaleandshift.github.io",
  trailingSlash: "always",
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: "light-dark()",
    },
  },
});
