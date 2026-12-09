import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Logos, icons and tiny avatars are plain <img> on purpose: SVGs and 1–4 KB files gain nothing from the
      // image optimizer. Photographs go through next/image (src/components/photo.tsx).
      "@next/next/no-img-element": "off",
      // The copy uses plain apostrophes; React escapes text, so this rule only adds noise.
      "react/no-unescaped-entities": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
