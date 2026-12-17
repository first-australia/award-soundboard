import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Emit relative asset URLs, so the build works from any sub-path such as
  // a GitHub Pages project site.
  base: "./",
  build: {
    // `pnpm run deploy` publishes build/ to GitHub Pages.
    outDir: "build",
  },
  server: {
    // The port react-scripts used; Vite moves to the next free one if taken.
    port: 3000,
    strictPort: true,
    // Open a browser on start, as react-scripts did; BROWSER=none skips it.
    open: true,
  },
  test: {
    // Render components in a simulated browser DOM, as Jest did.
    environment: "jsdom",
  },
});
