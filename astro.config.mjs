import { defineConfig } from "astro/config";

export default defineConfig({
  build: {
    // Match the existing portfolio URLs on the static host.
    format: "file",
  },
});
