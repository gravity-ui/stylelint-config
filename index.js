import postcssScss from 'postcss-scss';

export default {
    plugins: ['@stylistic/stylelint-plugin'],
    rules: {
        // Possible errors
        'at-rule-no-unknown': true,
        'color-no-invalid-hex': true,
        'font-family-no-duplicate-names': true,
        'function-calc-no-unspaced-operator': true,
        'function-linear-gradient-no-nonstandard-direction': true,
        'string-no-newline': true,
        'unit-no-unknown': true,
        'shorthand-property-no-redundant-values': true,
        'property-no-unknown': true,
        'declaration-block-no-duplicate-properties': [
            true,
            {ignore: ['consecutive-duplicates-with-different-syntaxes']},
        ],
        'declaration-block-no-redundant-longhand-properties': true,
        'declaration-block-no-shorthand-property-overrides': true,
        'selector-pseudo-class-no-unknown': true,
        'selector-pseudo-element-no-unknown': true,
        'selector-type-no-unknown': true,
        'media-feature-name-no-unknown': true,
        'no-invalid-double-slash-comments': true,

        // Limit language features
        'color-named': 'never',
        'value-no-vendor-prefix': true,
        'property-no-vendor-prefix': true,
        'declaration-no-important': true,
        '@stylistic/scss/declaration-block-single-line-max-declarations': [1, {disableFix: true}],
        'selector-max-id': 1,
        'selector-no-vendor-prefix': true,
        'media-feature-name-no-vendor-prefix': true,
        'at-rule-no-vendor-prefix': true,
        'value-keyword-case': [
            'lower',
            {
                camelCaseSvgKeywords: true,
                ignoreKeywords: [/^--/],
                ignoreProperties: [
                    /^--/,
                    /^container(-name)?$/i,
                    /^view-transition-(class|group|name)$/i,
                ],
            },
        ],
        'selector-type-case': 'lower',
        'rule-empty-line-before': ['always', {ignore: ['inside-block']}],
        'at-rule-empty-line-before': [
            'always',
            {
                except: ['blockless-after-same-name-blockless'],
                ignore: ['inside-block'],
            },
        ],
    },
    overrides: [
        {
            files: ['**/*.scss'],
            customSyntax: postcssScss,
            plugins: ['stylelint-scss'],
            rules: {
                'at-rule-no-unknown': null,
                'no-invalid-double-slash-comments': null,
                'scss/at-rule-no-unknown': true,
            },
        },
    ],
};
