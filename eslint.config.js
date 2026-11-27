import globals from "globals";
export default [
  { ignores: ["dist/**", "node_modules/**", ".playwright-mcp/**"] },
  {
    files: ["**/*.js"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: { "no-undef": "error", "no-unreachable": "error" },
  },
];
