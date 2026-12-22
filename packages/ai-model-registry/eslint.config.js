import { createConfig } from "@anolilab/eslint-config";

/** @type {import("@anolilab/eslint-config").PromiseFlatConfigComposer} */
export default createConfig(
    {
        css: false,
        ignores: [
            "dist",
            "node_modules",
            "coverage",
            "__fixtures__",
            "__docs__",
            "examples",
            "vitest.config.ts",
            "packem.config.ts",
            ".secretlintrc.cjs",
            "tsconfig.eslint.json",
            "README.md",
            "data",
            "assets",
            "src/icons-sprite.ts",
            "scripts",
            "public",
            ".prettierrc.cjs",
            "MIGRATION.md",
        ],
        jsx: false,
        react: false,
        // @anolilab/eslint-config 31 turns type-aware rules on by itself.
        // Enable this after the lint errors are fixed.
        typescript: {
            isTypeAware: false,
        },
        unicorn: false,
    },
    {
        files: ["**/__tests__"],
        rules: {
            "unicorn/prefer-module": "off",
        },
    },
    {
        // Needs type information, which is off (see above).
        files: ["**/*.test.ts"],
        rules: {
            "vitest/unbound-method": "off",
        },
    },
    {
        files: ["src/providers/*.ts", "src/types/*.ts"],
        rules: {
            "no-secrets/no-secrets": "off",
            "sonarjs/cognitive-complexity": "off",
        },
    },
    {
        files: ["scripts/**/*.ts"],
        rules: {
            "import/no-extraneous-dependencies": "off",
            "no-console": "off",
        },
    },
    {
        rules: {
            // Prettier is the formatter of record for this package, and these two rules
            // demand the opposite of what it emits: prettier writes `(await x) ?? y` and
            // `[...(await x)]`, and puts `=` at the end of the line above a wrapped union
            // type. Enforcing them would make `lint:eslint` and `lint:prettier` unfixable
            // at the same time.
            "@stylistic/no-extra-parens": "off",
            "@stylistic/operator-linebreak": "off",
        },
    },
);
