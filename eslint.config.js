import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import { defineConfig, globalIgnores } from "eslint/config"
import eslintConfigPrettier from "eslint-config-prettier"

// Build tooling and build-time code: runs in Node, never in the browser.
const nodeFiles = [
  "*.config.{js,mjs}",
  "scripts/**",
  "marketing/**",
  "src/utils/ogRender.js",
  "src/pages/**/*.js",
]
// Cloudflare Pages Functions: Workers runtime (fetch/Request/Response, no DOM).
const workerFiles = ["functions/**"]

export default defineConfig([
  globalIgnores(["dist", "coverage", ".claude", ".astro", ".wrangler"]),
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
  },
  {
    files: ["**/*.{js,jsx,mjs}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat["recommended-latest"],
      reactRefresh.configs.vite,
      eslintConfigPrettier,
    ],
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      "no-unused-vars": ["error", { ignoreRestSiblings: true }],
    },
  },
  {
    files: ["**/*.{js,jsx,mjs}"],
    ignores: [...nodeFiles, ...workerFiles],
    languageOptions: { globals: globals.browser },
  },
  {
    // Islands ship to the browser: build-time-only page messages stay out.
    files: ["src/**/*.jsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "i18n/site(/|$)",
              message: "src/i18n/site holds build-time-only messages; islands use src/i18n.",
            },
          ],
        },
      ],
    },
  },
  {
    files: nodeFiles,
    languageOptions: { globals: globals.node },
  },
  {
    files: workerFiles,
    languageOptions: { globals: globals.worker },
  },
])
