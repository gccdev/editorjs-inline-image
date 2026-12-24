const js = require('@eslint/js');

const readonly = (names) => Object.fromEntries(names.map((name) => [name, 'readonly']));

const browser = readonly(['atob', 'clearTimeout', 'console', 'document', 'fetch', 'File', 'FileReader', 'FormData', 'MutationObserver', 'setTimeout', 'Uint8Array']);
const node = readonly(['__dirname', 'module', 'process', 'require']);
const jest = readonly(['afterAll', 'afterEach', 'beforeAll', 'beforeEach', 'describe', 'expect', 'it', 'jest', 'test']);

module.exports = [
  { ignores: ['dist/**', 'coverage/**', '.claude/**'] },
  js.configs.recommended,
  {
    rules: {
      'array-callback-return': 'error',
      'consistent-return': 'error',
      eqeqeq: 'error',
      'no-console': ['error', { allow: ['error'] }],
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-shadow': 'error',
      'no-unused-expressions': 'error',
      'no-unused-vars': ['error', { args: 'after-used', caughtErrors: 'none' }],
      'no-use-before-define': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'prefer-promise-reject-errors': 'error',
      radix: 'error',
    },
  },
  { files: ['src/**/*.js'], languageOptions: { globals: browser } },
  { files: ['test/**/*.js'], languageOptions: { globals: { ...browser, ...node, ...jest } } },
  { files: ['*.js'], languageOptions: { sourceType: 'commonjs', globals: node } },
];
