import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals"; // <--- 1. Import globals

export default tseslint.config({
  // 1. Target your TypeScript files
  files: ["**/*.ts", "**/*.tsx"],

  // 2. The Core Fix: Use the TS Parser
  languageOptions: {
    globals: {
      ...globals.node, // <--- 2. Add Node.js variables (defines 'process')
      ...globals.browser, // <--- 3. Optional: Add if you use 'window' or 'fetch'
    },
    parser: tseslint.parser,
    parserOptions: {
      // This allows ESLint to understand your project's types
      project: "./tsconfig.json",
      tsconfigRootDir: import.meta.dirname,
    },
  },

  // 3. Apply the recommended TS rules
  plugins: {
    "@typescript-eslint": tseslint.plugin,
  },
  rules: {
    ...js.configs.recommended.rules,
    ...tseslint.configs.recommended.rules,
    "no-unused-vars": "warn",
  },
});
