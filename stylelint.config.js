/**
 * Stylelint configuration of the project.
 *
 * - `./stylelint/index.js`: the rules shared by every project started from
 *   Strateo CSS (BEM naming, design tokens, no `@import`).
 * - `stylelint-config-clean-order`: consistent, grouped property order.
 * - Rules below cover Sass member naming, SassDoc comments and the layers
 *   allowed to hold raw values. Add project-specific exceptions here.
 */
const KEBAB = '[a-z][a-z0-9]*(?:-[a-z0-9]+)*';

/** @type {import('stylelint').Config} */
export default {
  extends: ['./stylelint/index.js', 'stylelint-config-clean-order'],
  ignoreFiles: ['dist/**', 'node_modules/**'],
  rules: {
    'scss/load-no-partial-leading-underscore': true,
    'scss/at-rule-no-unknown': true,
    // A leading hyphen marks a module-private member (Sass module system).
    'scss/dollar-variable-pattern': [`^-?${KEBAB}$`, { ignore: 'local' }],
    'scss/at-mixin-pattern': `^-?${KEBAB}$`,
    'scss/at-function-pattern': `^-?${KEBAB}$`,
    // Blank `//` lines structure SassDoc and header blocks.
    'scss/comment-no-empty': null,
    // Grouping of related variables is left to the author.
    'scss/dollar-variable-empty-line-before': null,
    'scss/percent-placeholder-pattern': `^${KEBAB}$`,
    'at-rule-empty-line-before': [
      'always',
      {
        except: ['blockless-after-same-name-blockless', 'first-nested'],
        ignore: ['after-comment'],
        ignoreAtRules: ['else'],
      },
    ],
  },
  overrides: [
    {
      // Settings define the tokens, tools build them and generic emits them on
      // :root: the only layers where raw values belong.
      files: ['src/scss/{settings,tools,generic}/**/*.scss'],
      rules: { 'scale-unlimited/declaration-strict-value': null },
    },
    {
      // Utilities must win; the reset enforces `[hidden]` and reduced motion.
      files: ['src/scss/utilities/**/*.scss', 'src/scss/generic/_reset.scss'],
      rules: { 'declaration-no-important': null },
    },
  ],
};
