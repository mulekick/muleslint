/**
 * Shareable Eslint configuration
 * @module
 */

/* eslint-disable import-x/no-named-as-default-member, n/no-extraneous-import */

// import modules
import eslint from "@eslint/js";
import {defineConfig} from 'eslint/config';
import stylistic from "@stylistic/eslint-plugin";
import typescript from "typescript-eslint";
import {importX} from "eslint-plugin-import-x";
import node from "eslint-plugin-n";
import react from "@eslint-react/eslint-plugin";
import hooks from "eslint-plugin-react-hooks";
import security from "eslint-plugin-security";
import html from "eslint-plugin-html";
import globals from "globals";

// import custom rules
import {coreDisableProblems} from "./rules/core.disable.problems.ts";
import {coreOverrideProblems} from "./rules/core.override.problems.ts";
import {coreOverrideSuggestions} from "./rules/core.override.suggestions.ts";
import {coreOverrideFormatting} from "./rules/core.override.formatting.ts";
import {nodeDisableProblems} from "./rules/node.disable.problems.ts";
import {nodeOverrideProblems} from "./rules/node.override.problems.ts";
import {nodeOverrideSuggestions} from "./rules/node.override.suggestions.ts";
import {typescriptOverrideStrict} from "./rules/typescript.override.strict.ts";

// import types
import type {Config} from "eslint/config";
import type {Plugin as EslintPlugin} from "@eslint/core";

/**
 * Export custom configuration.
 */
const muleslint: Array<Config> = defineConfig([
    {
        name: `eslint-config-muleslint/recommended`,
        basePath: `.`,
        // lint js as well as ts, exclude build files
        files: [ `**/*.{js,jsx,ts,tsx}` ],
        ignores: [ `**/dist/**`, `**/build/**` ],
        "extends": [
            // eslint recommended
            eslint.configs.recommended,
            // stylistic recommended
            stylistic.configs.recommended,
            // typescript strictly typed
            typescript.configs.strictTypeChecked,
            // import recommended
            importX.flatConfigs.recommended,
            importX.flatConfigs.typescript,
            // node recommended
            node.configs[`flat/recommended`],
            // react + hooks recommended
            react.configs[`strict-typescript`],
            hooks.configs.flat.recommended,
            // disable redundant hooks related rules
            react.configs[`disable-conflict-eslint-plugin-react-hooks`],
            // security recommended
            security.configs.recommended
        ],
        languageOptions: {
            ecmaVersion: `latest`,
            sourceType: `module`,
            // global variables for supported environments
            globals: {
                ...globals.browser,
                ...globals.serviceworker,
                ...globals.nodeBuiltin
            },
            // typescript parser for eslint + options
            parser: typescript.parser,
            parserOptions: {
                // general parser options
                allowReserved: false,
                ecmaFeatures: {
                    globalReturn: false,
                    impliedStrict: true,
                    jsx: true
                },
                // use nearest tsconfig for type-checked linting
                projectService: true,
                onUnsupportedTypeScriptVersion: `error`
            }
        },
        // allow inline comments, report unused
        linterOptions: {
            noInlineConfig: false,
            reportUnusedDisableDirectives: `warn`
        },
        // declare as plugin for compatibility
        plugins: {
            html: html as EslintPlugin
        },
        // custom rules
        rules: {
            ...coreDisableProblems,
            ...coreOverrideProblems,
            ...coreOverrideSuggestions,
            ...coreOverrideFormatting,
            ...nodeDisableProblems,
            ...nodeOverrideProblems,
            ...nodeOverrideSuggestions,
            ...typescriptOverrideStrict
        },
        // plugin detects react version
        settings: {
            "react-x": {version: `detect`}
        }
    },
    // disable type-checked linting for js files
    {
        files: [ `**/*.{js,jsx}` ],
        "extends": [ typescript.configs.disableTypeChecked ]
    }
]);

export default muleslint;