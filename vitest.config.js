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
      // `npm run test:coverage` (CI) fails below these. The overall floor is
      // low because tests pin one locale, so the other catalogs never run;
      // the code that decides a loading is held to a higher bar.
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 60,
        lines: 80,
        "src/{components,hooks}/**": { statements: 90, branches: 85, functions: 90, lines: 90 },
        "src/utils/**": { statements: 95, branches: 90, functions: 95, lines: 95 },
        // safety-critical: weight, CG and envelope checks
        "src/utils/calculations.js": { statements: 95, branches: 95, functions: 100, lines: 95 },
      },
    },
  },
})
