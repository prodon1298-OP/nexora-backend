
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // ------------------------------------------
  // GLOBAL IGNORE PATTERNS
  // ------------------------------------------
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'coverage/**',
      'test-results/**',
      'prisma/migrations/**',
      '*.tsbuildinfo',
    ],
  },

  // ------------------------------------------
  // JAVASCRIPT RECOMMENDED RULES
  // ------------------------------------------
  js.configs.recommended,

  // ------------------------------------------
  // TYPESCRIPT RECOMMENDED RULES
  // ------------------------------------------
  ...tseslint.configs.recommended,

  // ------------------------------------------
  // NEXORA BACKEND RULES
  // ------------------------------------------
  {
    files: ['src/**/*.ts', 'test/**/*.ts'],

    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },

    rules: {
      // TypeScript handles undefined-name checking.
      'no-undef': 'off',

      // ----------------------------------------
      // TYPESCRIPT QUALITY
      // ----------------------------------------

      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      '@typescript-eslint/no-explicit-any': 'error',

      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'inline-type-imports',
        },
      ],

      // ----------------------------------------
      // JAVASCRIPT SAFETY
      // ----------------------------------------

      'no-async-promise-executor': 'error',
      'no-constant-condition': 'error',
    },
  },

  // ------------------------------------------
  // TEST FILE RULES
  // ------------------------------------------
  {
    files: ['test/**/*.ts'],

    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },
);
