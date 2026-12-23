import babelParser from "@babel/eslint-parser";
import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import boundaries from "eslint-plugin-boundaries";
import globals from "globals";

// typescript-eslint does not support TypeScript 7, so TypeScript files are
// parsed with Babel only to check import boundaries. `tsc` checks the types.
const typescriptParserOptions = {
  requireConfigFile: false,
  babelOptions: {
    babelrc: false,
    configFile: false,
    parserOpts: { plugins: ["typescript"] },
  },
};

// Areas and import directions from docs/ARCHITECTURE.md (ADR-0002).
const toEntryPoint = (...types) => ({
  to: { element: { types, fileInternalPath: "index.ts" } },
});

export default [
  { ignores: ["dist/", "coverage/"] },
  {
    files: ["**/*.js"],
    ...js.configs.recommended,
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: babelParser,
      parserOptions: typescriptParserOptions,
    },
  },
  {
    files: ["src/**/*.ts"],
    plugins: { boundaries },
    settings: {
      "boundaries/elements": [
        { type: "simulation", pattern: "src/simulation", partialMatch: false },
        { type: "game", pattern: "src/game", partialMatch: false },
        { type: "feature", pattern: "src/features/*", partialMatch: false },
        { type: "app", pattern: "src/app", partialMatch: false },
      ],
      "import/resolver": { node: { extensions: [".ts", ".js"] } },
    },
    rules: {
      ...boundaries.configs.strict.rules,
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          policies: [
            { allow: { dependency: { relationship: { to: "internal" } } } },
            { allow: { to: { module: { origin: ["external", "core"] } } } },
            {
              from: { element: { type: "game" } },
              allow: toEntryPoint("simulation"),
            },
            {
              from: { element: { type: "feature" } },
              allow: toEntryPoint("game", "simulation"),
            },
            {
              from: { element: { type: "app" } },
              allow: toEntryPoint("game", "simulation", "feature"),
            },
          ],
        },
      ],
    },
  },
  prettier,
];
