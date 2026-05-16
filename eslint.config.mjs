import js from '@eslint/js';
import react from 'eslint-plugin-react';

const browserGlobals = {
  DOMParser: 'readonly',
  Node: 'readonly',
  console: 'readonly',
  document: 'readonly',
  fetch: 'readonly',
  import: 'readonly',
  structuredClone: 'readonly',
  window: 'readonly'
};

const nodeGlobals = {
  Buffer: 'readonly',
  console: 'readonly',
  process: 'readonly',
  setTimeout: 'readonly'
};

export default [
  {
    ignores: [
      'node_modules/**',
      'apps/web/dist/**',
      'apps/**/node_modules/**',
      'apps/api/data/*.db',
      'apps/web/vite-dev*.log'
    ]
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true }
      }
    },
    rules: {
      'no-console': 'error'
    }
  },
  {
    files: ['apps/web/src/**/*.{js,jsx}'],
    plugins: {
      react
    },
    languageOptions: {
      globals: browserGlobals
    },
    rules: {
      'react/jsx-uses-vars': 'error'
    }
  },
  {
    files: ['apps/api/**/*.js', 'apps/mcp/**/*.js'],
    languageOptions: {
      globals: nodeGlobals
    }
  },
  {
    files: ['apps/api/tests/**/*.js'],
    languageOptions: {
      globals: {
        ...nodeGlobals,
        describe: 'readonly',
        expect: 'readonly',
        it: 'readonly'
      }
    }
  }
];
