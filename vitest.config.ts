import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

/**
 * Tests run the real components in a simulated browser.
 *
 * There is no browser in the build sandbox, so this is the only way to catch
 * a broken aria tree or a download that never reports its failure. jsdom is
 * not a renderer: nothing here checks how anything looks, only what the DOM
 * claims and what the state does.
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.tsx", "tests/**/*.test.ts"],
  },
});
