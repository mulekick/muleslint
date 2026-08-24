import {defineConfig} from 'rolldown';

// global build options
export default defineConfig([
    {
        platform: `node`,
        checks: {
            couldNotCleanDirectory: true,
            emptyImportMeta: true,
            eval: true,
            commonJsVariableInEsm: true,
            importIsUndefined: true,
            mixedExports: true,
            preferBuiltinFeature: true,
            unresolvedEntry: true,
            unresolvedImport: true,
            unsupportedTsconfigOption: true
        },
        // all packages marked as external
        external: /^[^./](?!:[/\\])/u,
        input: [ `eslint.config.ts` ],
        tsconfig: `tsconfig.json`,
        output: {
            format: `esm`,
            codeSplitting: true,
            strict: true,
            strictExecutionOrder: true,
            preserveModules: true,
            dir: `dist`
        }
    }
]);