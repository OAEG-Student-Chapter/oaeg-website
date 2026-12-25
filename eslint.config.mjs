import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import nextIdiomatic from "./eslint/next-idiomatic-plugin.cjs";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    plugins: {
      "next-idiomatic": nextIdiomatic,
    },
    rules: {
      "@next/next/no-img-element": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "next/router",
              message: "Use `next/navigation` in the App Router.",
            },
            {
              name: "next/head",
              message:
                "Export `metadata` or `generateMetadata` in the App Router.",
            },
            {
              name: "next/document",
              message: "Use `app/layout.tsx` in the App Router.",
            },
            {
              name: "axios",
              message:
                "Use native `fetch` with Next.js caching (`next: { revalidate }`).",
            },
          ],
          patterns: [
            {
              group: ["next/font/*"],
              message:
                "Centralize `next/font` declarations in `src/lib/fonts.ts`.",
            },
          ],
        },
      ],
      "react/no-array-index-key": "error",
      "react/jsx-no-target-blank": "error",
      "react/button-has-type": "error",
      "react/self-closing-comp": "error",
      "jsx-a11y/click-events-have-key-events": "error",
      "jsx-a11y/no-static-element-interactions": "error",
      "next-idiomatic/no-client-page-or-layout": "error",
      "next-idiomatic/no-deprecated-image-priority": "error",
      "next-idiomatic/require-image-sizes-with-fill": "error",
      "next-idiomatic/no-external-next-link": "error",
      "next-idiomatic/no-unnecessary-use-client": "error",
      "next-idiomatic/no-inline-style-tag": "error",
      "next-idiomatic/no-hardcoded-internal-href": "error",
      "next-idiomatic/require-edge-runtime-for-dynamic-routes": "error",
    },
  },
  {
    files: ["src/lib/fonts.ts"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
  {
    files: ["src/lib/routes.ts", "tests/**/*"],
    rules: {
      "next-idiomatic/no-hardcoded-internal-href": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    ".open-next/**",
    ".wrangler/**",
    "coverage/**",
    "next-env.d.ts",
  ]),
]);
