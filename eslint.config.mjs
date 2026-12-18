import js from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import importX from "eslint-plugin-import-x";
import jest from "eslint-plugin-jest";
import jsxA11y from "eslint-plugin-jsx-a11y-x";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import reactHooks from "eslint-plugin-react-hooks";
import sonarjs from "eslint-plugin-sonarjs";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
    globalIgnores([
        ".github",
        ".next",
        "coverage",
        "node_modules",
        "src/styles/css",
        "dist",
        "build",
        ".docusaurus",
    ]),
    js.configs.recommended,
    tseslint.configs.recommended,
    eslintReact.configs["recommended-typescript"],
    reactHooks.configs.flat.recommended,
    jsxA11y.configs.recommended,
    jest.configs["flat/recommended"],
    sonarjs.configs.recommended,
    importX.flatConfigs.recommended,
    importX.flatConfigs.typescript,
    {
        settings: {
            jest: { version: 29 },
            "import-x/resolver-next": [createTypeScriptImportResolver()],
        },
        languageOptions: {
            globals: { ...globals.browser, ...globals.es2015, ...globals.jest },
        },
        rules: {
            "import-x/no-unresolved": [
                "error",
                { ignore: ["^@theme/", "^@docusaurus/", "^@site/"] },
            ],
            "import-x/order": [
                "error",
                {
                    groups: [
                        "builtin",
                        "external",
                        "parent",
                        "sibling",
                        "index",
                    ],
                    "newlines-between": "always",
                    pathGroups: [
                        {
                            pattern: "react",
                            group: "external",
                            position: "before",
                        },
                    ],
                    pathGroupsExcludedImportTypes: ["react"],
                    alphabetize: { order: "asc", caseInsensitive: true },
                },
            ],
        },
    },
    {
        files: ["**/*.js"],
        rules: {
            "@typescript-eslint/no-require-imports": "off",
            "@typescript-eslint/explicit-module-boundary-types": "off",
        },
    },
    prettierRecommended,
]);
