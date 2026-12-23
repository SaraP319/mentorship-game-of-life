import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Tests that need a simulated DOM opt in with `// @vitest-environment jsdom`.
    environment: "node",
    include: ["src/**/*.test.ts"],
    passWithNoTests: true,
  },
});
