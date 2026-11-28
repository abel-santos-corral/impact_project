export default {
  extends: ['stylelint-config-standard-scss'],

  ignoreFiles: ['dist/**/*.css', 'node_modules/**/*.css'],

  rules: {
    'color-no-invalid-hex': true,
    'declaration-no-important': true,
    'selector-max-id': 0,
    'max-nesting-depth': 3,
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?$',
      {
        message: 'Use kebab-case with optional BEM element and modifier syntax.',
      },
    ],
  },
};
