export default {
  extends: ['stylelint-config-standard-scss'],

  ignoreFiles: ['dist/**/*.css', 'node_modules/**/*.css'],

  rules: {
    'color-no-invalid-hex': true,
    'declaration-no-important': true,
    'selector-max-id': 0,
    'max-nesting-depth': 3,
  },
};
