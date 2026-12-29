import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  // Regla de arquitectura 1: domain no importa nada de otras capas, React ni APIs de navegador
  {
    files: ['src/domain/**/*.{js,jsx}'],
    ignores: ['src/domain/__tests__/**'],
    languageOptions: {
      globals: {},
    },
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                'react',
                'react/*',
                'react-dom',
                'react-dom/*',
                'motion',
                'motion/*',
                '../application/*',
                '../../application/*',
                '../infrastructure/*',
                '../../infrastructure/*',
                '../presentation/*',
                '../../presentation/*',
                '../app/*',
                '../../app/*',
                '**/application/**',
                '**/infrastructure/**',
                '**/presentation/**',
                '**/app/**',
              ],
              message:
                'La capa domain es pura: no puede importar React, navegador ni otras capas.',
            },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        { name: 'window', message: 'domain no puede usar APIs del navegador.' },
        { name: 'document', message: 'domain no puede usar APIs del navegador.' },
        { name: 'localStorage', message: 'domain no puede usar localStorage.' },
        { name: 'sessionStorage', message: 'domain no puede usar sessionStorage.' },
        { name: 'navigator', message: 'domain no puede usar APIs del navegador.' },
        { name: 'fetch', message: 'domain no puede realizar peticiones de red.' },
      ],
    },
  },
  // Regla de arquitectura 2: application solo importa domain (y react para hooks)
  {
    files: ['src/application/**/*.{js,jsx}'],
    ignores: ['src/application/__tests__/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '../infrastructure/*',
                '../../infrastructure/*',
                '../presentation/*',
                '../../presentation/*',
                '../app/*',
                '../../app/*',
                '**/infrastructure/**',
                '**/presentation/**',
                '**/app/**',
                '*.json',
                '**/*.json',
              ],
              message:
                'application solo puede importar domain (y React en hooks); recibe repositorios por inyección.',
            },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        { name: 'localStorage', message: 'application no accede directamente a localStorage; usa un repositorio inyectado.' },
        { name: 'sessionStorage', message: 'application no accede directamente a sessionStorage.' },
      ],
    },
  },
  // Regla de arquitectura 3: infrastructure no importa presentation ni app
  {
    files: ['src/infrastructure/**/*.{js,jsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '../presentation/*',
                '../../presentation/*',
                '../app/*',
                '../../app/*',
                '**/presentation/**',
                '**/app/**',
              ],
              message:
                'infrastructure no puede depender de presentation ni de app.',
            },
          ],
        },
      ],
    },
  },
  // Regla de arquitectura 4: presentation nunca usa localStorage ni lee JSON ni infrastructure directamente
  {
    files: ['src/presentation/**/*.{js,jsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '../infrastructure/*',
                '../../infrastructure/*',
                '**/infrastructure/**',
                '*.json',
                '**/*.json',
              ],
              message:
                'presentation no puede importar infrastructure ni archivos JSON directamente; consume datos vía app/application.',
            },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        {
          name: 'localStorage',
          message:
            'presentation nunca usa localStorage directamente; usa los casos de uso inyectados desde app.',
        },
        {
          name: 'sessionStorage',
          message: 'presentation nunca usa sessionStorage directamente.',
        },
      ],
    },
  },
  // Pruebas Vitest
  {
    files: ['src/**/__tests__/**/*.{js,jsx}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
])
