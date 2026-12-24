import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  {
    // Os testes são E2E: nada de mocks (ver AGENTS.md).
    files: ["tests/**/*.test.js"],
    rules: {
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          [
            "fn",
            "spyOn",
            "mock",
            "doMock",
            "unmock",
            "doUnmock",
            "mocked",
            "importMock",
            "mockObject",
            "stubGlobal",
            "stubEnv",
          ].map((method) => [
            method,
            `vi.${method} é proibido: os testes são E2E, sem mocks (ver AGENTS.md).`,
          ]),
        ),
      ],
    },
  },
  prettier,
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
