import { defineConfig, configDefaults } from "vitest/config"
import react from "@vitejs/plugin-react"

// Unit/component tests run the React app directly (no Astro pages involved).
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // enables @testing-library/react auto-cleanup between tests
    environment: "jsdom",
    // VM contexts reuse one worker per thread instead of re-booting jsdom per file (~3x faster)
    pool: "vmThreads",
    setupFiles: "./vitest.setup.js",
    exclude: [...configDefaults.exclude, ".claude/**", ".astro/**"],
    coverage: {
      include: ["src/**/*.{js,jsx}"],
      exclude: ["src/pages/**", "src/layouts/**", "src/**/*.astro", "src/components/AppIsland.jsx"],
      // json-summary feeds .github/workflows/report-coverage.yml (coverage/coverage-summary.json)
      reporter: ["text", "html", "json-summary"],
    },
  },
})
