import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/global-setup.mjs",
    // Falha o teste que termina sem executar nenhum expect().
    expect: { requireAssertions: true },
  },
});
