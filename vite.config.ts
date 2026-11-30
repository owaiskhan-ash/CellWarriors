import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  // relative asset URLs, so the same dist/ works on a domain root and inside
  // the Capacitor WebView; every runtime asset path goes through lib/utils asset()
  base: "./",
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    // The chapter scripts are the bulk of the bundle: a hundred chapters of
    // prose plus their measured cue timings all ship together. At ten series
    // that is around 520 kB raw, 168 kB gzipped including the audio player.
    // The warning is raised to the real figure rather than left to fire on
    // every build, which is how a warning stops being read.
    chunkSizeWarningLimit: 560,
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    // the sandbox preview proxies from a per-session host; allow it and any
    // e2b.app subdomain so the live preview loads
    allowedHosts: [".e2b.app", "localhost", "127.0.0.1"],
  },
  preview: {
    host: "0.0.0.0",
    port: 5173,
    allowedHosts: [".e2b.app", "localhost", "127.0.0.1"],
  },
});
