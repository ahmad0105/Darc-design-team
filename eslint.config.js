import globals from 'globals';

const strictBugRules = {
  'no-undef': 'error',
  'no-use-before-define': ['error', { functions: false, classes: true, variables: true }],
  'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
  'no-empty': ['warn', { allowEmptyCatch: true }],
  'no-shadow': 'warn',
  'no-unreachable': 'error',
  'no-unreachable-loop': 'error',
  'no-dupe-keys': 'error',
  'no-dupe-args': 'error',
  'no-dupe-else-if': 'error',
  'no-duplicate-case': 'error',
  'no-constant-binary-expression': 'error',
  'no-self-compare': 'error',
  'no-self-assign': 'error',
  'no-loss-of-precision': 'error',
  'no-constructor-return': 'error',
  'no-cond-assign': ['error', 'except-parens'],
  'no-fallthrough': 'error',
  'no-async-promise-executor': 'error',
  'no-unsafe-finally': 'error',
  'no-unsafe-negation': 'error',
  'no-unsafe-optional-chaining': 'error',
  'no-func-assign': 'error',
  'no-import-assign': 'error',
  'no-const-assign': 'error',
  'no-class-assign': 'error',
  'no-irregular-whitespace': 'error',
  'no-sparse-arrays': 'error',
  'no-unexpected-multiline': 'error',
  'use-isnan': 'error',
  'getter-return': 'error',
  'for-direction': 'error',
  'valid-typeof': 'error'
};

export default [
  {
    files: ['public/src/**/*.js', 'public/app.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.es2021,
        state: 'writable',
        api: 'readonly',
        showToast: 'readonly',
        closeModal: 'readonly',
        renderView: 'readonly',
        renderApp: 'readonly',
        can: 'readonly',
        isAdmin: 'readonly',
        choose: 'readonly',
        t: 'readonly',
        esc: 'readonly',
        icon: 'readonly',
        avatar: 'readonly',
        __APP_VERSION__: 'readonly'
      }
    },
    rules: strictBugRules
  },
  {
    files: ['darc-cloud-backend/src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.es2021,
        crypto: 'readonly',
        Buffer: 'readonly',
        caches: 'readonly',
        Response: 'readonly',
        Request: 'readonly',
        Headers: 'readonly',
        fetch: 'readonly',
        HTMLRewriter: 'readonly'
      }
    },
    rules: strictBugRules
  }
];
