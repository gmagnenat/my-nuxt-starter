import antfu from "@antfu/eslint-config";
import pluginVueA11y from "eslint-plugin-vuejs-accessibility";

import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
  antfu(
    {
      type: "app",
      vue: true,
      typescript: true,
      formatters: {
        css: true,
        html: true,
        markdown: "prettier",
      },
      stylistic: {
        indent: 2,
        semi: true,
        quotes: "double",
      },
      ignores: [".pnpm-store/**", "**/migrations/*"],
    },
    ...pluginVueA11y.configs["flat/recommended"],
    {
      rules: {
        "vuejs-accessibility/label-has-for": [
          "error",
          {
            required: {
              some: ["nesting", "id"],
            },
          },
        ],
        "vue/max-attributes-per-line": [
          "error",
          {
            singleline: {
              max: 3,
            },
            multiline: {
              max: 1,
            },
          },
        ],
        "ts/no-redeclare": ["off"],
        "ts/consistent-type-definitions": ["error", "type"],
        "no-console": ["warn"],
        "antfu/no-top-level-await": ["off"],
        "node/prefer-global/process": ["off"],
        "node/no-process-env": ["error"],
        "unicorn/filename-case": [
          "error",
          {
            cases: {
              kebabCase: true,
              camelCase: true,
              pascalCase: true,
            },
            ignore: ["README.md"],
          },
        ],
      },
    },
  ),
);
