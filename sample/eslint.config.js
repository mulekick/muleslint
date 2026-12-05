/* eslint-disable n/no-unpublished-import */
import muleslint from "@mulekick/eslint-config-muleslint";
import {defineConfig, globalIgnores} from "eslint/config";

export default defineConfig(
    // ignore node_modules and build directories
    globalIgnores([ `**/node_modules/**`, `**/dist/**`, `**/build/**` ]),
    // apply shareable config
    ...muleslint,
    // lint config files and / or source js files with types (typescript-eslint)
    {
        languageOptions: {
            parserOptions: {
                projectService: {
                    allowDefaultProject: [ `*.config.js` ]
                },
                tsconfigRootDir: import.meta.dirname
            }
        }
    }
);