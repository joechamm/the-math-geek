// eslint.config.js
import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";

export default [
  js.configs.recommended,
  eslintConfigPrettier,
  {
    "rules": {
      "eqeqeq": "error",
      "curly": "warn",
      "no-unused-vars": "warn",
      "no-undef": "warn"
    }
  },
  {
    "languageOptions": {
      "ecmaVersion": 6,
      "sourceType": "module"
    }
  },
  {
    "ignores": ["**/.*", "node_modules/**", "dist/**", "build/**", "coverage/**", "test/**", "tests/**"]
  }
]
