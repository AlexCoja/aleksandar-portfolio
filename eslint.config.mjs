import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import { fileNaming } from './eslint-rules/file-naming.mjs';

/**
 * Atomic design import rules:
 * a layer may only import from layers *below* it.
 *   atoms      -> (nothing from components)
 *   molecules  -> atoms
 *   organisms  -> atoms, molecules
 *   templates  -> atoms, molecules, organisms
 */
const layer = (name) => [`@/components/${name}`, `@/components/${name}/*`];
const restrict = (layers, message) => ({
  'no-restricted-imports': ['error', { patterns: [{ group: layers.flatMap(layer), message }] }],
});

export default defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    rules: {
      '@typescript-eslint/consistent-type-imports': ['warn', { prefer: 'type-imports' }],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'react/jsx-no-useless-fragment': 'warn',
      // components, hooks and utils are arrow functions: export const Button = () => {}
      'func-style': ['error', 'expression'],
      'react/function-component-definition': [
        'error',
        { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' },
      ],
    },
  },

  {
    files: ['src/components/atoms/**'],
    rules: restrict(
      ['molecules', 'organisms', 'templates'],
      'Atoms must not import molecules, organisms or templates.',
    ),
  },
  {
    files: ['src/components/molecules/**'],
    rules: restrict(['organisms', 'templates'], 'Molecules may only import atoms.'),
  },
  {
    files: ['src/components/organisms/**'],
    rules: restrict(['templates'], 'Organisms must not import templates.'),
  },

  // Folder and file names (see "Naming convention" in README.md). `app` follows Next's own names.
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/app/**'],
    plugins: { local: { rules: { 'file-naming': fileNaming } } },
    rules: { 'local/file-naming': 'error' },
  },

  // keep last: turns off rules that conflict with Prettier
  prettier,

  globalIgnores(['.next/**', 'out/**', 'build/**', 'coverage/**', 'next-env.d.ts']),
]);
