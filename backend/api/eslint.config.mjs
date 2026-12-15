// @ts-nocheck
import eslint from '@eslint/js';
import globals from 'globals';
export default [
  {
    ignores: ['eslint.config.mjs', 'dist/**'],
  },
  eslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
        // Names referenced by TypeScript's emitted runtime metadata. The
        // generated code guards these with typeof checks before using them.
        Express: 'readonly',
        Partial: 'readonly',
      },
      sourceType: 'commonjs',
    },
    // TypeScript's legacy decorator helper assigns within a conditional.
    rules: {
      'no-cond-assign': 'off',
    },
  },
];
