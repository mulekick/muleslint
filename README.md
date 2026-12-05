# My ESLint config for Javascript, Typescript, React and Node 🚀

![GitHub package.json version](https://img.shields.io/github/package-json/v/mulekick/muleslint)
![GitHub License](https://img.shields.io/github/license/mulekick/muleslint)
![Last Commit](https://img.shields.io/github/last-commit/mulekick/muleslint)
![NPM Version](https://img.shields.io/npm/v/@mulekick/eslint-config-muleslint)
![NPM Downloads](https://img.shields.io/npm/dt/@mulekick/eslint-config-muleslint)
[![Socket Badge](https://socket.dev/api/badge/npm/package/@mulekick/eslint-config-muleslint)](https://socket.dev/npm/package/@mulekick/eslint-config-muleslint)

I use the ESLint extension on Visual Studio code in my day-to day coding activities. I find ESLint to be of a great help to write some proper, clean-cut ES6 code, avoid errors and enforce best practices. Here is the configuration I use to lint my `*.js`, `*.ts`, `*.jsx` and  `*.tsx` files, available as a [shareable config](https://www.npmjs.com/package/@mulekick/eslint-config-muleslint).

## How I use ESLint in my dev environment

- Windows 10 x64, Hyper-V enabled.
- Debian Bookworm running in a Hyper-V VM.
- Node.js v24.16.0 LTS on Debian.
- VSCode targeting Debian through SSH.
- VSCode ESLint extension enabled.
- ESLint v10.16.0 installed as a project dev dependency.
- `@mulekick/eslint-config-muleslint` installed as a project dev dependency.
- A minimal `eslint.config.js` file included in the project's root folder :

```js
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
```

_Note : typescript-eslint's [**project service**](https://typescript-eslint.io/packages/parser#projectservice) setup above is required to configure rules that require type information._

## Use it in your own project
- Install with `npx install-peerdeps --dev @mulekick/eslint-config-muleslint`.
- Be sure to add the above `eslint.config.js` file in your project's root folder. 

## Configuration details
- This configuration uses the new eslint [flat config format](https://eslint.org/docs/latest/use/configure/configuration-files).
- It extends the following configurations :

| configuration                          | description                                                                                                                                                                  |
|----------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `eslint.configs.recommended`           | core [eslint](https://eslint.org/) recommended configuration                                                                                                                 |
| `stylistic.configs.recommended`        | recommended configuration for [stylistic-related](https://eslint.style/guide/why) eslint rules                                                                               |
| `typescript.configs.strictTypeChecked` | strict configuration for eslint [typescript plugin](https://typescript-eslint.io) with [type-checked linting](https://typescript-eslint.io/getting-started/typed-linting) 🤖 |
| `importX.flatConfigs.recommended`      | recommended configuration for eslint [import plugin](https://github.com/un-ts/eslint-plugin-import-x)                                                                        |
| `n.configs['flat/recommended']`        | recommended configuration for eslint [node plugin](https://github.com/eslint-community/eslint-plugin-n)                                                                      |
| `react.configs['strict-typescript']`   | strict configuration for eslint [react plugin](https://eslint-react.xyz/) with typescript support                                                                            |
| `security.configs.recommended`         | recommended configuration for eslint [security plugin](https://github.com/eslint-community/eslint-plugin-security)                                                           |

- It also uses the [html plugin](https://github.com/BenoitZugmeyer/eslint-plugin-html) to lint JS code in HTML pages `<script>` tags.
- Quite a few of the `eslint.configs.recommended` and `stylistic.configs.recommended` options are overriden 😁
- The use of modern ECMA features (ES6 and beyond) is enforced whenever possible.
- The use of [Crockford](https://www.crockford.com/code.html) indentation (4 spaces) and unix-style line breaks is enforced as well.
- [ESM modules](https://nodejs.org/api/esm.html#modules-ecmascript-modules) use is enforced too, therefore making strict mode mandatory everywhere 👍