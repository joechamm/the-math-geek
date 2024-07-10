import tsParser from "@typescript-eslint/parser";
//import { parseForESLint } from "@graphql-eslint/eslint-plugin";
import * as graphqlEslint from "@graphql-eslint/eslint-plugin";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";
import eslintConfigPrettier from "eslint-config-prettier";
import eslintPluginReact from 'eslint-plugin-react';
import eslintPluginReactHooks from 'eslint-plugin-react-hooks';
import meta from "./package.json";
const __filename = fileURLToPath(meta.url);
const __dirname = path.dirname(__filename);


const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default [
    js.configs.recommended,
    eslintConfigPrettier,
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    {
        rules: {
            eqeqeq: "error",
            curly: "warn",
            "no-unused-vars": "warn",
            "no-undef": "warn",
        },
    },
    {
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            ecmaFeatures: {
                jsx: true,
            },
        },
    },
    eslintPluginReact.configs.recommended,
    eslintPluginReactHooks.configs.recommended,
    {
    ignores: ["**/.*", "**/node_modules"],
}, ...compat.extends("eslint:recommended", "plugin:@typescript-eslint/recommended").map(config => ({
    ...config,
    files: ["**/*.ts", "**/*.tsx"],
})), {
    files: ["**/*.ts", "**/*.tsx"],

    languageOptions: {
        globals: {},
        parser: tsParser,
    },

    // processor: "@graphql-eslint/graphql",
    processor: graphqlEslint.processors.graphql,
}, {
    files: ["**/*.graphql"],

    plugins: {
        "@graphql-eslint": graphqlEslint,
    },

    languageOptions: {
        // parser: parseForESLint,
        parser: graphqlEslint.parseForESLint,
    },

    rules: {
        "@graphql-eslint/no-anonymous-operations": "error",

        "@graphql-eslint/naming-convention": ["error", {
            OperationDefinition: {
                style: "PascalCase",
                forbiddenPrefixes: ["Query", "Mutation", "Subscription", "Get"],
                forbiddenSuffixes: ["Query", "Mutation", "Subscription"],
            },
        }],
    },
}];
