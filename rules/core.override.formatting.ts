/**
 * Override default options for eslint:recommended rules
 * @module
 */

// import types
import type {Config} from "eslint/config";

/**
 * Override layout & formatting related rules.
 */
export const coreOverrideFormatting: Config[`rules`] = {
    // !!! 20261203 : disabled (see list-style) !!!
    // "@stylistic/array-bracket-newline": [ `warn`, `consistent` ],
    // upgrade this to error ...
    // !!! 20261203 : disabled (see list-style) !!!
    // "@stylistic/array-bracket-spacing": [ `error`, `always` ],
    // !!! 20261203 : disabled (see list-style) !!!
    // "@stylistic/array-element-newline": [ `warn`, `consistent` ],
    "@stylistic/arrow-parens": [ `error`, `as-needed` ],
    // arrow functions spacing ...
    "@stylistic/arrow-spacing": [ `error`, {
        before: true,
        after: true
    } ],
    // align this w/ object-curly-spacing for consistency ...
    "@stylistic/block-spacing": [ `error`, `never` ],
    // maybe switch single-line to true later ...
    "@stylistic/brace-style": [ `error`, `1tbs`, {
        allowSingleLine: true
    } ],
    "@stylistic/comma-dangle": [ `error`, `never` ],
    "@stylistic/comma-spacing": [ `error`, {
        before: false,
        after: true
    } ],
    "@stylistic/comma-style": [ `error`, `last` ],
    // keep this on 'never' to distinguish from arrays ...
    "@stylistic/computed-property-spacing": [ `error`, `never` ],
    "@stylistic/dot-location": [ `error`, `property` ],
    // no new lines at the end of files ...
    "@stylistic/eol-last": [ `error`, `never` ],
    "@stylistic/function-call-spacing": [ `error`, `never` ],
    // experiment with this ...
    // !!! 20261203 : disabled (see list-style) !!!
    // "@stylistic/function-call-argument-newline": [ `warn`, `consistent` ],
    // no valid reason to ever change that setting ...
    // !!! 20261203 : disabled (see list-style) !!!
    // "@stylistic/function-paren-newline": [ `error`, `multiline` ],
    "@stylistic/generator-star-spacing": [ `error`, {
        before: false,
        after: true
    } ],
    // experiment with this ...
    "@stylistic/implicit-arrow-linebreak": [ `error`, `beside` ],
    // enforce 'Crockford' indentation ...
    "@stylistic/indent": [ `error`, 4, {
        // the default values for the multitude of available options sound good until proved otherwise ...
        flatTernaryExpressions: false,
        ignoreComments: true
    } ],
    // enforce 'Crockford' indentation ...
    "@stylistic/indent-binary-ops": [ `error`, 4 ],
    // downgrade to warn until the correct pattern is found
    "@stylistic/jsx-closing-tag-location": [ `warn` ],
    // enforce curly braces around props and children
    "@stylistic/jsx-curly-brace-presence": [ `error`, {
        props: `always`,
        children: `always`,
        propElementValues: `always`
    } ],
    // enforce no space for object literals and spaces for jsx attributes ...
    "@stylistic/jsx-curly-spacing": [ `warn`, {
        when: `always`,
        attributes: true,
        children: true
    } ],

    // enforce 'Crockford' indentation ...
    "@stylistic/jsx-indent-props": [ `error`, 4 ],

    // turn this off for it conflicts with core no-extra-parens ...
    "@stylistic/jsx-wrap-multilines": [ `off` ],
    "@stylistic/key-spacing": [ `error`, {
        mode: `strict`
    } ],
    "@stylistic/keyword-spacing": [ `error`, {
        before: true,
        after: true
    } ],
    "@stylistic/linebreak-style": [ `error`, `unix` ],
    // no newline after single line class members ...
    "@stylistic/lines-between-class-members": [ `warn`, `always`, {
        exceptAfterSingleLine: true
    } ],
    // single replacement rule for future deprecation of :
    // - array-bracket-newline
    // - array-bracket-spacing
    // - array-element-newline
    // - function-call-argument-newline
    // - function-paren-newline
    // - object-curly-newline
    // - object-curly-spacing
    // - object-property-newline
    // !!! 20261203 : review and fine tune over time to match previous behavior !!!
    "@stylistic/list-style": [ `error`, {
        empty: `ignore`,
        singleLine: {
            spacing: `never`,
            maxItems: 6
        },
        overrides: {
            [`[]`]: {singleLine: {spacing: `always`}},
            CallExpression: {singleLine: {maxItems: 9}},
            ExportNamedDeclaration: {singleLine: {spacing: `never`}},
            ImportDeclaration: {singleLine: {spacing: `never`}},
            ObjectExpression: {singleLine: {spacing: `never`}},
            ObjectPattern: {singleLine: {spacing: `never`}},
            TSTypeLiteral: {singleLine: {spacing: `never`}},
            TSTupleType: {singleLine: {spacing: `never`}}
        }
    } ],
    // this rule remains as is as there is very few exceptions to it ...
    "@stylistic/max-statements-per-line": [ `error`, {
        max: 2
    } ],
    // enforce style consistency for ts interfaces declarations ...
    "@stylistic/member-delimiter-style": [ `error`, {
        multiline: {
            delimiter: `semi`,
            requireLast: true
        },
        singleline: {
            delimiter: `semi`,
            requireLast: false
        },
        multilineDetection: `brackets`
    } ],
    "@stylistic/multiline-ternary": [ `error`, `always-multiline` ],
    "@stylistic/new-parens": [ `error`, `always` ],
    // making newline mandatory at each chained call ...
    "@stylistic/newline-per-chained-call": [ `error`, {
        // 3 chained calls max on the same line ...
        ignoreChainWithDepth: 3
    } ],
    "@stylistic/no-extra-parens": [ `error`, `all`, {
        conditionalAssign: false,
        returnAssign: false,
        nestedBinaryExpressions: false,
        ignoredNodes: [ `ArrowFunctionExpression[body.type=ConditionalExpression]` ]
    } ],
    // downgrade to warn (inline comments, matrixes representation etc) ...
    "@stylistic/no-multi-spaces": [ `warn` ],
    // other options remain as is ...
    "@stylistic/no-multiple-empty-lines": [ `error` ],
    "@stylistic/no-tabs": [ `error` ],
    "@stylistic/no-trailing-spaces": [ `error` ],
    "@stylistic/no-whitespace-before-property": [ `error` ],
    "@stylistic/nonblock-statement-body-position": [ `error`, `below` ],
    // downgrade to 6 to improve code readability ...
    // !!! 20261203 : disabled (see list-style) !!!
    // "@stylistic/object-curly-newline": [ `error`, {
    //     ObjectExpression: {
    //         multiline: true,
    //         minProperties: 6,
    //         consistent: true
    //     },
    //     // except for destructuring patterns ...
    //     ObjectPattern: `never`,
    //     ImportDeclaration: {
    //         multiline: true,
    //         minProperties: 6,
    //         consistent: true
    //     },
    //     ExportDeclaration: {
    //         multiline: true,
    //         minProperties: 6,
    //         consistent: true
    //     }
    // } ],
    // !!! 20261203 : disabled (see list-style) !!!
    // enforce no spacing for object literals ...
    // "@stylistic/object-curly-spacing": [ `error`, `never` ],
    // !!! 20261203 : disabled (see list-style) !!!
    // this rule remains as-is as there are very few exceptions to it ...
    // "@stylistic/object-property-newline": [ `error`, {
    //     allowAllPropertiesOnSameLine: true
    // } ],
    // force the use of end-of-line operators for multi-lines expressions ...
    "@stylistic/operator-linebreak": [ `error`, `after` ],
    // keeping this disabled on the side to (maybe) fine tune later, but enabling it really removes some flexibility ...
    "@stylistic/padded-blocks": [ `off`, `always` ],
    "@stylistic/padding-line-between-statements": [ `off`, {
        blankLine: `always`,
        prev: `*`,
        next: [
            `if`,
            `for`,
            `class`,
            `const`,
            `do`,
            `let`,
            `return`,
            `switch`,
            `try`,
            `var`,
            `while`
        ]
    } ],
    // this rule is one of the most important one to me and changing it would require serious counter arguments about performance ...
    "@stylistic/quotes": [ `error`, `backtick`, {
        avoidEscape: true,
        allowTemplateLiterals: `always`
    } ],
    "@stylistic/quote-props": [ `error`, `as-needed`, {
        keywords: true,
        unnecessary: true,
        numbers: true
    } ],
    "@stylistic/rest-spread-spacing": [ `error`, `never` ],
    // pretend ASI does not exist hehe ...
    "@stylistic/semi": [ `error`, `always` ],
    "@stylistic/semi-spacing": [ `error`, {
        before: false,
        after: true
    } ],
    "@stylistic/semi-style": [ `error`, `last` ],
    "@stylistic/space-before-blocks": [ `error`, `always` ],
    "@stylistic/space-before-function-paren": [ `error`, {
        anonymous: `never`,
        named: `never`,
        asyncArrow: `never`,
        [`catch`]: `always`
    } ],
    "@stylistic/space-in-parens": [ `error`, `never` ],
    "@stylistic/space-infix-ops": [ `error`, {
        // original way of casting to int32 ...
        int32Hint: false
    } ],
    "@stylistic/space-unary-ops": [ `error`, {
        words: true,
        nonwords: false
    } ],
    "@stylistic/switch-colon-spacing": [ `error`, {
        after: false,
        before: true
    } ],
    // use spaces in template literals and don't use in JSX expressions ...
    "@stylistic/template-curly-spacing": [ `error`, `always` ],
    "@stylistic/template-tag-spacing": [ `error`, `never` ],
    // make type annotations pattern consistent with the key-spacing rule ...
    // see https://github.com/eslint-stylistic/eslint-stylistic/pull/1037
    // deprecated arrow override is still supported, maybe create an issue to ask for official reinstatement ?
    // !!! 20261203 : ESlint 10.16 now errors, experiment disabling overrides, reassess later !!!
    "@stylistic/type-annotation-spacing": [ `error`, {
        before: false,
        after: true
        // overrides: {
        //     arrow: {
        //         before: true,
        //         after: true
        //     }
        // }
    } ],
    // !!! not included in stylistic (broken) !!!
    "unicode-bom": [ `error`, `never` ],
    "@stylistic/wrap-iife": [ `error`, `inside`, {
        functionPrototypeMethods: true
    } ],
    "@stylistic/yield-star-spacing": [ `error`, {
        before: false,
        after: true
    } ]
};