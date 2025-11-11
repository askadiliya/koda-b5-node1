import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";
import stylistic from "@stylistic/eslint-plugin";

export default defineConfig([
  { files: [ "**/*.js" ], languageOptions: { sourceType: "commonjs" } },
  {
    files: [ "**/*.{js,mjs,cjs}" ],
    languageOptions: { globals: globals.node },
    plugins: { "@stylistic": stylistic },
    rules: {
      semi: "error",
      "no-var": "error",
      "@stylistic/quotes": [ "error", "double" ],
      "@stylistic/array-bracket-spacing": [ "error", "always" ],
      "eslint @stylistic/operator-linebreak": ["error", "before"]
    },
  },

  globalIgnores([ "eslint.config.js" ]),
]);
