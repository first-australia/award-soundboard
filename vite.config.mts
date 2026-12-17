import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Emit relative asset URLs, so the build works from any sub-path (GitHub
  // Pages) and from the file system (the Electron app loads build/index.html).
  base: "./",
  build: {
    // public/electron.js, gh-pages and electron-builder all expect build/.
    outDir: "build",
  },
  server: {
    // The electron-dev scripts wait for the dev server on this port.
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
